# World Compare

World Bank Open Data ile 2–3 ülkeyi 10 temel göstergede karşılaştıran, %100 statik (build gerektirmeyen) web uygulaması.

## Yapı
- `index.html`, `styles.css`, `app.js` — vanilla JS ön yüz, Chart.js (CDN)
- `scripts/fetch_data.py` — World Bank API v2'den son 25 yılın verisini çeker (yalnızca standart kütüphane)
- `data/` — `countries.json`, `indicators.json`, `meta.json` ve gösterge başına `<KOD>.json` (`{"TUR":[[yıl,değer],...]}`)
- `.github/workflows/update-data.yml` — her ayın 1'inde ve manuel olarak veriyi günceller, değişiklik varsa commit eder

## Yerel çalıştırma
```bash
python3 scripts/fetch_data.py   # veriyi indir / güncelle
python3 -m http.server 8000     # http://localhost:8000
```
Paylaşım linki örneği: `?c=TUR,DEU,JPN&ind=NY.GDP.PCAP.CD&lang=tr`

## GitHub Pages
1. Depoyu GitHub'a gönderin (`main` dalı).
2. Settings → Pages → Source: "Deploy from a branch", Branch: `main`, klasör `/ (root)`.
3. Settings → Actions → General → Workflow permissions: "Read and write permissions" (otomatik commit için).
4. İsterseniz Actions → "Update data" → "Run workflow" ile veriyi hemen yenileyin.

## Lisans / Atıf
Veriler: [World Bank Open Data](https://data.worldbank.org/), CC BY 4.0.
