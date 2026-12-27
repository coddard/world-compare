#!/usr/bin/env python3
"""Fetch World Bank indicators for real countries and write compact static JSON to data/.

Standard library only. Retries with exponential backoff and timeouts.
"""
import json
import sys
import time
import urllib.error
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

API = "https://api.worldbank.org/v2"
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
YEARS = 25
TIMEOUT = 60
RETRIES = 4

# (code, category, tr, en, unit, higher_is_better)
INDICATORS = [
    ("NY.GDP.PCAP.CD", "economy", "Kişi başı GSYH (cari US$)", "GDP per capita (current US$)", "usd", True),
    ("NY.GDP.PCAP.PP.CD", "economy", "Kişi başı GSYH, SAGP (cari int. $)", "GDP per capita, PPP (current int. $)", "usd", True),
    ("NY.GDP.MKTP.KD.ZG", "economy", "GSYH büyümesi (yıllık %)", "GDP growth (annual %)", "pct", True),
    ("FP.CPI.TOTL.ZG", "economy", "Enflasyon, TÜFE (%)", "Inflation, consumer prices (%)", "pct", False),
    ("NE.EXP.GNFS.ZS", "economy", "İhracat (GSYH %)", "Exports (% of GDP)", "pct", None),
    ("BX.KLT.DINV.WD.GD.ZS", "economy", "Doğrudan yabancı yatırım, net giriş (GSYH %)", "FDI, net inflows (% of GDP)", "pct", None),
    ("SP.POP.TOTL", "people", "Toplam nüfus", "Population, total", "num", None),
    ("SP.DYN.LE00.IN", "people", "Doğuşta beklenen yaşam süresi (yıl)", "Life expectancy at birth (years)", "years", True),
    ("SP.DYN.TFRT.IN", "people", "Doğurganlık hızı (kadın başına doğum)", "Fertility rate (births per woman)", "dec", None),
    ("SP.URB.TOTL.IN.ZS", "people", "Kentsel nüfus (%)", "Urban population (%)", "pct", None),
    ("SI.POV.GINI", "people", "Gini endeksi", "Gini index", "dec", False),
    ("SL.UEM.TOTL.ZS", "work", "İşsizlik oranı (%)", "Unemployment (%)", "pct", False),
    ("SL.UEM.1524.ZS", "work", "Genç işsizliği, 15-24 (%)", "Youth unemployment, 15-24 (%)", "pct", False),
    ("IT.NET.USER.ZS", "work", "İnternet kullanıcıları (%)", "Internet users (%)", "pct", True),
    ("GB.XPD.RSDV.GD.ZS", "work", "Ar-Ge harcaması (GSYH %)", "R&D expenditure (% of GDP)", "pct", True),
    ("TX.VAL.TECH.MF.ZS", "work", "Yüksek teknoloji ihracatı (imalat ihracatı %)", "High-tech exports (% of manufactured exports)", "pct", True),
    ("EG.FEC.RNEW.ZS", "energy", "Yenilenebilir enerji tüketimi (%)", "Renewable energy consumption (%)", "pct", True),
    ("EG.ELC.ACCS.ZS", "energy", "Elektriğe erişim (nüfus %)", "Access to electricity (% of population)", "pct", True),
    ("AG.LND.FRST.ZS", "energy", "Orman alanı (arazi %)", "Forest area (% of land)", "pct", True),
    (["EN.GHG.CO2.PC.CE.AR5", "EN.ATM.CO2E.PC"], "energy", "Kişi başı CO2 emisyonu (ton CO2e)", "CO2 emissions per capita (t CO2e)", "dec", False),
    ("SH.XPD.CHEX.GD.ZS", "health", "Sağlık harcaması (GSYH %)", "Health expenditure (% of GDP)", "pct", None),
    ("SE.XPD.TOTL.GD.ZS", "health", "Eğitim harcaması (GSYH %)", "Education expenditure (% of GDP)", "pct", None),
    ("SH.MED.PHYS.ZS", "health", "Hekim sayısı (1.000 kişi başına)", "Physicians (per 1,000 people)", "dec", True),
    ("SE.ADT.LITR.ZS", "health", "Yetişkin okuryazarlık oranı (%)", "Adult literacy rate (%)", "pct", True),
]
CATEGORIES = {"economy": {"tr": "Ekonomi", "en": "Economy"}, "people": {"tr": "Nüfus & Toplum", "en": "People"},
              "work": {"tr": "İş & Teknoloji", "en": "Work & Tech"}, "energy": {"tr": "Enerji & Çevre", "en": "Energy"},
              "health": {"tr": "Sağlık & Eğitim", "en": "Health & Edu"}}
GEO_SOURCES = [
    "https://restcountries.com/v3.1/all?fields=cca3,capital,region,area,currencies,flag",
    # REST Countries v1-v4 were retired (v5 needs an API key); this is the open dataset REST Countries was built on
    "https://raw.githubusercontent.com/mledoze/countries/master/countries.json",
]


def get_json(url):
    last = None
    for attempt in range(RETRIES):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "world-compare/1.0"})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                payload = json.loads(r.read().decode("utf-8"))
            if isinstance(payload, list) and payload and isinstance(payload[0], dict) and "message" in payload[0]:
                raise RuntimeError(payload[0]["message"])
            return payload
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, RuntimeError, ConnectionError, OSError) as e:
            last = e
            wait = 2 ** attempt
            print(f"  retry {attempt + 1}/{RETRIES} in {wait}s: {e}", file=sys.stderr)
            time.sleep(wait)
    raise RuntimeError(f"Failed: {url}: {last}")


def get_all(path, params):
    out, page = [], 1
    while True:
        q = "&".join(f"{k}={v}" for k, v in {**params, "format": "json", "page": page}.items())
        payload = get_json(f"{API}/{path}?{q}")
        if not isinstance(payload, list) or len(payload) < 2 or payload[1] is None:
            break
        out.extend(payload[1])
        if page >= int(payload[0].get("pages", 1)):
            break
        page += 1
    return out


def fetch_countries():
    rows = get_all("country", {"per_page": 400})
    countries = {}
    for c in rows:
        if c.get("region", {}).get("id") in ("NA", "", None) or c["region"].get("value") == "Aggregates":
            continue  # aggregates
        countries[c["id"]] = {
            "name": c["name"],
            "iso2": c["iso2Code"],
            "region": c["region"]["value"].strip(),
            "income": c["incomeLevel"]["value"].strip(),
        }
    return dict(sorted(countries.items(), key=lambda kv: kv[1]["name"]))


# World Bank ISO3 -> dataset code where they differ
GEO_ALIASES = {"XKX": "UNK"}  # Kosovo
# Manual corrections applied on top of the fetched profiles
GEO_OVERRIDES = {
    # Channel Islands = Jersey + Guernsey (Bailiwick) in World Bank data
    "CHI": {"capital": "Saint Helier / St. Peter Port", "continent": "Europe", "area": 194,
            "currency": {"code": "GBP", "symbol": "£"}, "flag": None},
    "MAC": {"capital": "Macau"},  # city-state, source leaves capital empty
    "PSE": {"currency": {"code": "ILS", "symbol": "₪"}},  # source lists EGP first; ILS is the main currency in use
}


def fetch_geo():
    """Capital/region/area/currency/flag keyed by ISO3. Returns {} if every source fails."""
    for url in GEO_SOURCES:
        try:
            rows = get_json(url)
            if not isinstance(rows, list) or len(rows) < 150:
                raise RuntimeError("unexpected payload")
            geo = {}
            for r in rows:
                cur = r.get("currencies") or {}
                code = next(iter(cur), None)
                geo[r["cca3"]] = {
                    "capital": (r.get("capital") or [None])[0],
                    "continent": r.get("region"),
                    "area": r.get("area"),
                    "currency": {"code": code, "symbol": (cur.get(code) or {}).get("symbol")} if code else None,
                    "flag": r.get("flag"),
                }
            print(f"  geo: {len(geo)} entries from {url}")
            return geo
        except Exception as e:  # graceful fallback
            print(f"  geo source failed ({url}): {e}", file=sys.stderr)
    return {}


def fetch_indicator(codes, start, end, countries):
    for code in ([codes] if isinstance(codes, str) else codes):
        try:
            rows = get_all(f"country/all/indicator/{code}", {"date": f"{start}:{end}", "per_page": 20000})
        except RuntimeError as e:
            print(f"  {code} unavailable: {e}", file=sys.stderr)
            continue
        series = {}
        for r in rows:
            iso3 = r.get("countryiso3code")
            if iso3 in countries and r.get("value") is not None:
                series.setdefault(iso3, {})[int(r["date"])] = round(float(r["value"]), 4)
        if series:
            return code, {k: [[y, v] for y, v in sorted(s.items())] for k, s in sorted(series.items())}
    raise RuntimeError(f"No data for {codes}")


def main():
    DATA.mkdir(exist_ok=True)
    end = date.today().year
    start = end - YEARS
    print("Fetching countries…")
    countries = fetch_countries()
    print(f"  {len(countries)} countries")
    geo = fetch_geo()
    old = {}
    if not geo and (DATA / "countries.json").exists():
        old = json.loads((DATA / "countries.json").read_text(encoding="utf-8"))
        print("  keeping previous geo fields", file=sys.stderr)
    for iso3, c in countries.items():
        g = geo.get(GEO_ALIASES.get(iso3, iso3)) or {k: old.get(iso3, {}).get(k) for k in ("capital", "continent", "area", "currency", "flag")}
        g = {**g, **GEO_OVERRIDES.get(iso3, {})} if geo else g
        c.update({k: v for k, v in g.items() if v is not None})

    meta_ind = []
    for codes, cat, tr, en, unit, hib in INDICATORS:
        print(f"Fetching {codes}…")
        code, compact = fetch_indicator(codes, start, end, countries)
        (DATA / f"{code}.json").write_text(json.dumps(compact, separators=(",", ":")), encoding="utf-8")
        print(f"  {code}: {len(compact)} countries")
        meta_ind.append({"code": code, "category": cat, "name": {"tr": tr, "en": en}, "unit": unit, "higherIsBetter": hib})

    (DATA / "countries.json").write_text(json.dumps(countries, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (DATA / "indicators.json").write_text(json.dumps({"categories": CATEGORIES, "indicators": meta_ind},
                                                     ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (DATA / "meta.json").write_text(json.dumps({
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "World Bank Open Data",
        "years": [start, end],
    }, indent=1), encoding="utf-8")
    print("Done.")


if __name__ == "__main__":
    main()
