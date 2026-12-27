# World Compare

Compare up to 4 countries on 24 World Bank indicators (25 years) — 100% static, no build step, GitHub Pages ready.

## Features
- 24 indicators in 5 categories (Economy, People, Work & Tech, Energy, Health & Edu)
- Country profile strip (flag, capital, continent, currency, area)
- Auto-insights (leader, ratio/gap, fastest 10-year change) computed in the browser
- KPI cards, category-filtered summary table, 5Y / 10Y / All ranges, Actual vs Index = 100
- Download PNG (with title + source), Export CSV, shareable URLs, EN / TR, Light / Dark
- Quick presets and "Surprise me"

## Structure
- `index.html`, `styles.css`, `app.js`, `favicon.svg` — vanilla JS + Chart.js (CDN)
- `scripts/fetch_data.py` — World Bank API v2 + country profiles (standard library only, retry + timeout)
- `scripts/validate_data.py` — ≥200 countries, 24 non-empty indicator files, core indicators present; exits 1 on failure
- `data/` — `countries.json`, `indicators.json` (with categories), `meta.json`, one `<CODE>.json` per indicator (`{"TUR":[[year,value],...]}`)
- `.github/workflows/update-data.yml` — monthly (1st) + manual; fetch → validate → commit only if data changed

Country profiles: REST Countries v3.1 is tried first. Its v1–v4 endpoints were retired (v5 requires an API key), so the script
falls back to the open [mledoze/countries](https://github.com/mledoze/countries) dataset REST Countries is built on. If both fail,
previous profile fields in `countries.json` are kept.

## Run locally
```bash
python3 scripts/fetch_data.py && python3 scripts/validate_data.py
python3 -m http.server 8000   # http://localhost:8000
```
Share URL: `?c=TUR,DEU,JPN&ind=NY.GDP.PCAP.CD&lang=tr&range=10&mode=index`

## GitHub Pages
1. Push to `main`.
2. Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. Settings → Actions → General → Workflow permissions → "Read and write permissions".
4. Optional: Actions → "Update data" → Run workflow.

## Attribution
Data: [World Bank Open Data](https://data.worldbank.org/) (CC BY 4.0). Country profiles: mledoze/countries (ODbL).

## Releasing
GitHub Pages caches files for 10 minutes. When `app.js` or `styles.css` change, bump the `?v=` query in `index.html` so visitors never get a new page with an old script.
