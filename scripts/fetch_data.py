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
RETRIES = 5

INDICATORS = [
    ("NY.GDP.PCAP.CD", "Kişi başı GSYH (cari US$)", "GDP per capita (current US$)", "usd"),
    ("NY.GDP.MKTP.KD.ZG", "GSYH büyüme oranı (%)", "GDP growth (annual %)", "pct"),
    ("FP.CPI.TOTL.ZG", "Enflasyon, TÜFE (%)", "Inflation, consumer prices (%)", "pct"),
    ("SP.POP.TOTL", "Toplam nüfus", "Population, total", "num"),
    ("SP.DYN.LE00.IN", "Doğuşta beklenen yaşam süresi (yıl)", "Life expectancy at birth (years)", "years"),
    ("SL.UEM.TOTL.ZS", "İşsizlik oranı (%)", "Unemployment rate (%)", "pct"),
    ("IT.NET.USER.ZS", "İnternet kullanım oranı (%)", "Individuals using the Internet (%)", "pct"),
    ("EG.FEC.RNEW.ZS", "Yenilenebilir enerji tüketimi (%)", "Renewable energy consumption (%)", "pct"),
    ("SH.XPD.CHEX.GD.ZS", "Sağlık harcaması / GSYH (%)", "Health expenditure (% of GDP)", "pct"),
    ("SE.XPD.TOTL.GD.ZS", "Eğitim harcaması / GSYH (%)", "Education expenditure (% of GDP)", "pct"),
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
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, RuntimeError, ConnectionError) as e:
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


def main():
    DATA.mkdir(exist_ok=True)
    end = date.today().year
    start = end - YEARS
    print("Fetching countries…")
    countries = fetch_countries()
    print(f"  {len(countries)} countries")

    meta_ind = []
    for code, tr, en, unit in INDICATORS:
        print(f"Fetching {code}…")
        rows = get_all(f"country/all/indicator/{code}", {"date": f"{start}:{end}", "per_page": 20000})
        series = {}
        for r in rows:
            iso3 = r.get("countryiso3code")
            if iso3 not in countries or r.get("value") is None:
                continue
            series.setdefault(iso3, {})[r["date"]] = round(float(r["value"]), 4)
        # compact: {"ISO3": [[year, value], ...]} sorted by year
        compact = {k: [[int(y), v] for y, v in sorted(s.items())] for k, s in sorted(series.items())}
        if not compact:
            raise RuntimeError(f"No data for {code}")
        (DATA / f"{code}.json").write_text(json.dumps(compact, separators=(",", ":")), encoding="utf-8")
        print(f"  {len(compact)} countries with data")
        meta_ind.append({"code": code, "name": {"tr": tr, "en": en}, "unit": unit})

    (DATA / "countries.json").write_text(json.dumps(countries, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (DATA / "indicators.json").write_text(json.dumps(meta_ind, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (DATA / "meta.json").write_text(json.dumps({
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "World Bank Open Data",
        "years": [start, end],
    }, indent=1), encoding="utf-8")
    print("Done.")


if __name__ == "__main__":
    main()
