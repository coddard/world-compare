#!/usr/bin/env python3
"""Sanity checks for data/ before committing. Exits 1 on failure."""
import json
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"
MIN_COUNTRIES = 200
MIN_INDICATORS = 24
CORE = {"NY.GDP.PCAP.CD": 180, "SP.POP.TOTL": 200, "SP.DYN.LE00.IN": 180}
errors = []


def load(name):
    try:
        return json.loads((DATA / name).read_text(encoding="utf-8"))
    except Exception as e:
        errors.append(f"{name}: unreadable ({e})")
        return None


countries = load("countries.json") or {}
if len(countries) < MIN_COUNTRIES:
    errors.append(f"countries.json: {len(countries)} countries (< {MIN_COUNTRIES})")
for iso3, c in countries.items():
    if len(iso3) != 3 or not c.get("name"):
        errors.append(f"countries.json: bad entry {iso3}")
with_geo = sum(1 for c in countries.values() if c.get("capital"))
missing_geo = [k for k, c in countries.items() if not (c.get("capital") and c.get("currency") and c.get("area"))]
if missing_geo:
    print(f"WARN: incomplete profile for {missing_geo}", file=sys.stderr)
if with_geo < MIN_COUNTRIES * 0.8:
    print(f"WARN: only {with_geo} countries have geo info", file=sys.stderr)

meta = load("meta.json") or {}
if not meta.get("updated"):
    errors.append("meta.json: missing 'updated'")

ind = load("indicators.json") or {}
inds = ind.get("indicators", [])
if len(inds) < MIN_INDICATORS:
    errors.append(f"indicators.json: {len(inds)} indicators (< {MIN_INDICATORS})")
for i in inds:
    if i.get("category") not in ind.get("categories", {}):
        errors.append(f"{i.get('code')}: unknown category")
    series = load(f"{i['code']}.json")
    if not isinstance(series, dict) or not series:
        errors.append(f"{i['code']}.json: empty")
        continue
    bad = [k for k, v in series.items() if k not in countries or not v or not all(len(p) == 2 for p in v)]
    if bad:
        errors.append(f"{i['code']}.json: malformed series for {bad[:5]}")
    need = CORE.get(i["code"])
    if need and len(series) < need:
        errors.append(f"{i['code']}.json: only {len(series)} countries (< {need})")
    print(f"ok  {i['code']:<24} {len(series):>3} countries")
for code in CORE:
    if code not in {i["code"] for i in inds}:
        errors.append(f"core indicator {code} missing")

if errors:
    print("\nVALIDATION FAILED:", *errors, sep="\n  - ", file=sys.stderr)
    sys.exit(1)
print(f"\nValidation passed: {len(countries)} countries ({with_geo} with geo), {len(inds)} indicators.")
