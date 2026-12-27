"use strict";
/* World Compare v2 — static, no build step. */
const I18N = {
  en: {
    headline: "Compare countries side by side", lede: "24 World Bank indicators across 25 years — compare up to 4 countries at a glance.",
    pick: "Countries", search: "Search a country…", full: "Max 4 countries — remove one to add another",
    quick: "Quick compare", surprise: "Surprise me", indicator: "Indicator", all: "All", actual: "Actual", index: "Index = 100",
    png: "Download PNG", copy: "Copy link", copied: "Copied!", summary: "Latest values", csv: "Export CSV",
    note: "Most recent available year shown under each value. Click a row to chart it.",
    source: "Data", geo: "Country profiles", updated: "Last updated", na: "n/a", remove: "Remove",
    min: "Keep at least 2 countries", tabAll: "All", indicatorCol: "Indicator",
    capital: "Capital", continent: "Continent", currency: "Currency", area: "Area",
    latest: "latest", change10: "10-yr change", noData: "No data for this indicator.",
    indexSub: (y) => `Index, ${y} = 100 for each country`, actualSub: "Actual values",
    themeLight: "Switch to dark theme", themeDark: "Switch to light theme", language: "Language", vs: "vs", pp: "pp", loadError: "Could not load data",
    lead: (c, v, y, best) => `<b>${c}</b> ${best ? "leads" : "has the highest value"} at <b>${v}</b> (${y}).`,
    ratio: (a, b, r) => `That is <b>${r}×</b> the level of ${b}.`,
    gap: (a, b, d) => `The gap to ${b} is <b>${d}</b>.`,
    fastest: (c, p, n) => `Over the last ${n} years, <b>${c}</b> changed the most: <b>${p}</b>.`,
    fastestPts: (c, p, n) => `Over the last ${n} years, <b>${c}</b> moved the most: <b>${p}</b> points.`,
  },
  tr: {
    headline: "Ülkeleri yan yana kıyasla", lede: "25 yıllık 24 Dünya Bankası göstergesiyle en fazla 4 ülkeyi tek bakışta kıyaslayın.",
    pick: "Ülkeler", search: "Ülke ara…", full: "En fazla 4 ülke — eklemek için birini kaldırın",
    quick: "Hızlı kıyas", surprise: "Rastgele Seç", indicator: "Gösterge", all: "Tümü", actual: "Gerçek Değer", index: "Endeks (100)",
    png: "PNG İndir", copy: "Linki Kopyala", copied: "Kopyalandı!", summary: "Güncel değerler", csv: "CSV Dışa Aktar",
    note: "Her değerin altında en son mevcut yıl gösterilir. Grafiğe almak için satıra tıklayın.",
    source: "Veri", geo: "Ülke profilleri", updated: "Son güncelleme", na: "veri yok", remove: "Kaldır",
    min: "En az 2 ülke kalmalı", tabAll: "Tümü", indicatorCol: "Gösterge",
    capital: "Başkent", continent: "Kıta", currency: "Para birimi", area: "Yüzölçümü",
    latest: "son", change10: "10 yıllık değişim", noData: "Bu gösterge için veri yok.",
    indexSub: (y) => `Endeks, her ülke için ${y} = 100`, actualSub: "Gerçek değerler",
    themeLight: "Koyu temaya geç", themeDark: "Açık temaya geç", language: "Dil", vs: "–", pp: "puan", loadError: "Veriler yüklenemedi",
    lead: (c, v, y, best) => `<b>${c}</b> <b>${v}</b> ile ${best ? "önde" : "en yüksek değere sahip"} (${y}).`,
    ratio: (a, b, r) => `Bu, ${b} düzeyinin <b>${r} katı</b>.`,
    gap: (a, b, d) => `${b} ile aradaki fark <b>${d}</b>.`,
    fastest: (c, p, n) => `Son ${n} yılda en çok değişen <b>${c}</b>: <b>${p}</b>.`,
    fastestPts: (c, p, n) => `Son ${n} yılda en çok hareket eden <b>${c}</b>: <b>${p}</b> puan.`,
  },
  es: {
    headline: "Compara países lado a lado", lede: "24 indicadores del Banco Mundial a lo largo de 25 años: compara hasta 4 países de un vistazo.",
    pick: "Países", search: "Buscar un país…", full: "Máximo 4 países: quita uno para añadir otro",
    quick: "Comparación rápida", surprise: "Elegir al azar", indicator: "Indicador", all: "Todo", actual: "Valor real", index: "Índice (100)",
    png: "Descargar PNG", copy: "Copiar enlace", copied: "¡Copiado!", summary: "Últimos valores", csv: "Exportar CSV",
    note: "Bajo cada valor se muestra el año más reciente disponible. Haz clic en una fila para graficarla.",
    source: "Datos", geo: "Perfiles de países", updated: "Última actualización", na: "s. d.", remove: "Quitar",
    min: "Deben quedar al menos 2 países", tabAll: "Todo", indicatorCol: "Indicador",
    capital: "Capital", continent: "Continente", currency: "Moneda", area: "Superficie",
    latest: "último", change10: "Variación en 10 años", noData: "No hay datos para este indicador.",
    indexSub: (y) => `Índice, ${y} = 100 para cada país`, actualSub: "Valores reales",
    themeLight: "Cambiar a tema oscuro", themeDark: "Cambiar a tema claro", language: "Idioma", vs: "vs.", pp: "pp",
    loadError: "No se pudieron cargar los datos",
    lead: (c, v, y, best) => `<b>${c}</b> ${best ? "lidera" : "tiene el valor más alto"} con <b>${v}</b> (${y}).`,
    ratio: (a, b, r) => `Es <b>${r} veces</b> el nivel de ${b}.`,
    gap: (a, b, d) => `La diferencia con ${b} es de <b>${d}</b>.`,
    fastest: (c, p, n) => `En los últimos ${n} años, <b>${c}</b> es el que más cambió: <b>${p}</b>.`,
    fastestPts: (c, p, n) => `En los últimos ${n} años, <b>${c}</b> es el que más se movió: <b>${p}</b> puntos.`,
  },
  de: {
    headline: "Länder direkt vergleichen", lede: "24 Weltbank-Indikatoren über 25 Jahre – vergleichen Sie bis zu 4 Länder auf einen Blick.",
    pick: "Länder", search: "Land suchen…", full: "Maximal 4 Länder – entfernen Sie eines, um ein anderes hinzuzufügen",
    quick: "Schnellvergleich", surprise: "Zufallsauswahl", indicator: "Indikator", all: "Alle", actual: "Ist-Wert", index: "Index (100)",
    png: "PNG herunterladen", copy: "Link kopieren", copied: "Kopiert!", summary: "Aktuelle Werte", csv: "CSV exportieren",
    note: "Unter jedem Wert steht das jüngste verfügbare Jahr. Klicken Sie auf eine Zeile, um sie im Diagramm anzuzeigen.",
    source: "Daten", geo: "Länderprofile", updated: "Zuletzt aktualisiert", na: "k. A.", remove: "Entfernen",
    min: "Mindestens 2 Länder erforderlich", tabAll: "Alle", indicatorCol: "Indikator",
    capital: "Hauptstadt", continent: "Kontinent", currency: "Währung", area: "Fläche",
    latest: "aktuell", change10: "Veränderung über 10 Jahre", noData: "Für diesen Indikator liegen keine Daten vor.",
    indexSub: (y) => `Index, ${y} = 100 je Land`, actualSub: "Ist-Werte",
    themeLight: "Zum dunklen Design wechseln", themeDark: "Zum hellen Design wechseln", language: "Sprache", vs: "vs.", pp: "Pp",
    loadError: "Daten konnten nicht geladen werden",
    lead: (c, v, y, best) => `${best ? "Spitzenreiter" : "Höchster Wert"}: <b>${c}</b> mit <b>${v}</b> (${y}).`,
    ratio: (a, b, r) => `Das entspricht dem <b>${r}-Fachen</b> des Schlusslichts (${b}).`,
    gap: (a, b, d) => `Abstand zum Schlusslicht (${b}): <b>${d}</b>.`,
    fastest: (c, p, n) => `Stärkste Veränderung in den letzten ${n} Jahren: <b>${c}</b> (<b>${p}</b>).`,
    fastestPts: (c, p, n) => `Stärkste Bewegung in den letzten ${n} Jahren: <b>${c}</b> (<b>${p}</b> Punkte).`,
  },
  fr: {
    headline: "Comparez les pays côte à côte", lede: "24 indicateurs de la Banque mondiale sur 25 ans : comparez jusqu’à 4 pays en un coup d’œil.",
    pick: "Pays", search: "Rechercher un pays…", full: "4 pays maximum : retirez-en un pour en ajouter un autre",
    quick: "Comparaison rapide", surprise: "Sélection aléatoire", indicator: "Indicateur", all: "Tout", actual: "Valeur réelle", index: "Indice (100)",
    png: "Télécharger le PNG", copy: "Copier le lien", copied: "Copié !", summary: "Dernières valeurs", csv: "Exporter en CSV",
    note: "L’année la plus récente disponible figure sous chaque valeur. Cliquez sur une ligne pour l’afficher dans le graphique.",
    source: "Données", geo: "Profils des pays", updated: "Dernière mise à jour", na: "n. d.", remove: "Retirer",
    min: "Gardez au moins 2 pays", tabAll: "Tout", indicatorCol: "Indicateur",
    capital: "Capitale", continent: "Continent", currency: "Monnaie", area: "Superficie",
    latest: "dernier", change10: "Variation sur 10 ans", noData: "Aucune donnée pour cet indicateur.",
    indexSub: (y) => `Indice, ${y} = 100 pour chaque pays`, actualSub: "Valeurs réelles",
    themeLight: "Passer au thème sombre", themeDark: "Passer au thème clair", language: "Langue", vs: "vs", pp: "pt",
    loadError: "Impossible de charger les données",
    lead: (c, v, y, best) => `${best ? "En tête" : "Valeur la plus élevée"} : <b>${c}</b>, avec <b>${v}</b> (${y}).`,
    ratio: (a, b, r) => `Soit <b>${r} fois</b> le niveau du dernier (${b}).`,
    gap: (a, b, d) => `Écart avec le dernier (${b}) : <b>${d}</b>.`,
    fastest: (c, p, n) => `Plus forte évolution sur ${n} ans : <b>${c}</b> (<b>${p}</b>).`,
    fastestPts: (c, p, n) => `Plus forte variation sur ${n} ans : <b>${c}</b> (<b>${p}</b> points).`,
  },
};
const LANGS = { en: { label: "English", locale: "en-US" }, tr: { label: "Türkçe", locale: "tr-TR" }, es: { label: "Español", locale: "es-ES" },
  de: { label: "Deutsch", locale: "de-DE" }, fr: { label: "Français", locale: "fr-FR" } };
// Compact units spelled per language so thousands never read as billions (e.g. TR "bin", DE "Tsd.").
const UNITS = {
  en: [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]],
  tr: [[1e12, " trn"], [1e9, " mlr"], [1e6, " mn"], [1e3, " bin"]],
  es: [[1e12, " B"], [1e9, " mil M"], [1e6, " M"], [1e3, " mil"]],
  de: [[1e12, " Bio."], [1e9, " Mrd."], [1e6, " Mio."], [1e3, " Tsd."]],
  fr: [[1e12, " Bn"], [1e9, " Md"], [1e6, " M"], [1e3, " k"]],
};
const CATEGORY_NAMES = {
  es: { economy: "Economía", people: "Población", work: "Trabajo y tecnología", energy: "Energía y medio ambiente", health: "Salud y educación" },
  de: { economy: "Wirtschaft", people: "Bevölkerung", work: "Arbeit & Technik", energy: "Energie & Umwelt", health: "Gesundheit & Bildung" },
  fr: { economy: "Économie", people: "Population", work: "Travail et technologie", energy: "Énergie et environnement", health: "Santé et éducation" },
};
const IND_NAMES = {
  "NY.GDP.PCAP.CD": ["PIB per cápita (US$ a precios actuales)", "BIP pro Kopf (aktuelle US$)", "PIB par habitant ($ US courants)"],
  "NY.GDP.PCAP.PP.CD": ["PIB per cápita, PPA ($ int. actuales)", "BIP pro Kopf, KKP (aktuelle int. $)", "PIB par habitant, PPA ($ int. courants)"],
  "NY.GDP.MKTP.KD.ZG": ["Crecimiento del PIB (% anual)", "BIP-Wachstum (% p. a.)", "Croissance du PIB (% annuel)"],
  "FP.CPI.TOTL.ZG": ["Inflación, precios al consumidor (%)", "Inflation, Verbraucherpreise (%)", "Inflation, prix à la consommation (%)"],
  "NE.EXP.GNFS.ZS": ["Exportaciones (% del PIB)", "Exporte (% des BIP)", "Exportations (% du PIB)"],
  "BX.KLT.DINV.WD.GD.ZS": ["IED, entradas netas (% del PIB)", "Ausländische Direktinvestitionen, Nettozuflüsse (% des BIP)", "IDE, entrées nettes (% du PIB)"],
  "SP.POP.TOTL": ["Población total", "Bevölkerung, gesamt", "Population totale"],
  "SP.DYN.LE00.IN": ["Esperanza de vida al nacer (años)", "Lebenserwartung bei Geburt (Jahre)", "Espérance de vie à la naissance (années)"],
  "SP.DYN.TFRT.IN": ["Tasa de fecundidad (nacimientos por mujer)", "Fertilitätsrate (Geburten je Frau)", "Taux de fécondité (naissances par femme)"],
  "SP.URB.TOTL.IN.ZS": ["Población urbana (%)", "Stadtbevölkerung (%)", "Population urbaine (%)"],
  "SI.POV.GINI": ["Índice de Gini", "Gini-Index", "Indice de Gini"],
  "SL.UEM.TOTL.ZS": ["Desempleo (%)", "Arbeitslosenquote (%)", "Chômage (%)"],
  "SL.UEM.1524.ZS": ["Desempleo juvenil, 15-24 (%)", "Jugendarbeitslosigkeit, 15–24 (%)", "Chômage des jeunes, 15-24 ans (%)"],
  "IT.NET.USER.ZS": ["Usuarios de internet (%)", "Internetnutzer (%)", "Utilisateurs d’internet (%)"],
  "GB.XPD.RSDV.GD.ZS": ["Gasto en I+D (% del PIB)", "F&E-Ausgaben (% des BIP)", "Dépenses de R&D (% du PIB)"],
  "TX.VAL.TECH.MF.ZS": ["Exportaciones de alta tecnología (% de manufacturas)", "Hochtechnologie-Exporte (% der Industrieexporte)", "Exportations de haute technologie (% des produits manufacturés)"],
  "EG.FEC.RNEW.ZS": ["Consumo de energía renovable (%)", "Verbrauch erneuerbarer Energien (%)", "Consommation d’énergie renouvelable (%)"],
  "EG.ELC.ACCS.ZS": ["Acceso a la electricidad (% de la población)", "Zugang zu Elektrizität (% der Bevölkerung)", "Accès à l’électricité (% de la population)"],
  "AG.LND.FRST.ZS": ["Superficie forestal (% del territorio)", "Waldfläche (% der Landfläche)", "Superficie forestière (% du territoire)"],
  "EN.GHG.CO2.PC.CE.AR5": ["Emisiones de CO2 per cápita (t CO2e)", "CO2-Emissionen pro Kopf (t CO2e)", "Émissions de CO2 par habitant (t CO2e)"],
  "SH.XPD.CHEX.GD.ZS": ["Gasto en salud (% del PIB)", "Gesundheitsausgaben (% des BIP)", "Dépenses de santé (% du PIB)"],
  "SE.XPD.TOTL.GD.ZS": ["Gasto en educación (% del PIB)", "Bildungsausgaben (% des BIP)", "Dépenses d’éducation (% du PIB)"],
  "SH.MED.PHYS.ZS": ["Médicos (por cada 1.000 personas)", "Ärzte (je 1.000 Einwohner)", "Médecins (pour 1 000 habitants)"],
  "SE.ADT.LITR.ZS": ["Tasa de alfabetización de adultos (%)", "Alphabetisierungsrate Erwachsener (%)", "Taux d’alphabétisation des adultes (%)"],
};
const CONTINENTS = {
  tr: { Africa: "Afrika", Americas: "Amerika", Asia: "Asya", Europe: "Avrupa", Oceania: "Okyanusya", Antarctic: "Antarktika" },
  es: { Africa: "África", Americas: "América", Asia: "Asia", Europe: "Europa", Oceania: "Oceanía", Antarctic: "Antártida" },
  de: { Africa: "Afrika", Americas: "Amerika", Asia: "Asien", Europe: "Europa", Oceania: "Ozeanien", Antarctic: "Antarktis" },
  fr: { Africa: "Afrique", Americas: "Amériques", Asia: "Asie", Europe: "Europe", Oceania: "Océanie", Antarctic: "Antarctique" },
};
const iname = (ind) => { const k = ["es", "de", "fr"].indexOf(S.lang); return (k >= 0 && IND_NAMES[ind.code]?.[k]) || ind.name[S.lang] || ind.name.en; };
const catName = (k) => CATEGORY_NAMES[S.lang]?.[k] || S.categories[k]?.[S.lang] || S.categories[k]?.en || k;
const DEFAULT = ["TUR", "DEU", "JPN"];
const MAX = 4;
const PRESETS = [["USA", "CHN", "IND"], ["TUR", "DEU", "JPN"], ["GBR", "FRA", "ITA"], ["SWE", "NOR", "FIN"]];
const INTERESTING = ["ISL", "SGP", "KOR", "CHL", "BWA", "VNM", "EST", "URY", "NZL", "MAR", "KAZ", "RWA", "CRI", "ARE", "IRL", "POL",
  "BRA", "MEX", "IDN", "NGA", "EGY", "ZAF", "ARG", "PER", "PHL", "THA", "MYS", "CHE", "AUT", "PRT", "GRC", "ISR", "QAT", "ETH", "KEN",
  "GEO", "ARM", "MNG", "BGD", "PAK", "LKA", "COL", "CAN", "AUS", "LUX", "MLT", "CYP", "SAU", "UZB", "GHA"];
const COLORS = ["--series-0", "--series-1", "--series-2", "--series-3"];
const svg = (d) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  x: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
};
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const $ = (s) => document.querySelector(s);
const S = { lang: "en", sel: [], ind: "NY.GDP.PCAP.CD", range: "all", mode: "actual", tab: "all",
  countries: {}, indicators: [], categories: {}, meta: null, cache: {}, chart: null };

const t = (k) => I18N[S.lang][k] ?? I18N.en[k];
const loc = () => LANGS[S.lang].locale;
const cssVar = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const color = (i) => cssVar(COLORS[i]);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const indMeta = (code) => S.indicators.find((i) => i.code === code);

let regionNames = {};
function cname(code) {
  const c = S.countries[code]; if (!c) return code;
  try {
    regionNames[S.lang] ??= new Intl.DisplayNames([S.lang], { type: "region" });
    const n = /^[A-Z]{2}$/.test(c.iso2) ? regionNames[S.lang].of(c.iso2) : null;
    return n && n !== c.iso2 ? n : c.name;
  } catch { return c.name; }
}

/* ---------- number formatting ---------- */
const nf = (d, o = {}) => new Intl.NumberFormat(loc(), { maximumFractionDigits: d, ...o });
// Own compact notation: EN K/M/B/T, TR bin/mn/mlr/trn — avoids "70 B" (TR bin) being read as billion.
function compact(v) {
  const a = Math.abs(v);
  const U = UNITS[S.lang];
  for (const [n, s] of U) if (a >= n) return nf(a / n >= 100 ? 0 : 1).format(v / n) + s;
  return nf(a < 10 ? 1 : 0).format(v);
}
function fmt(v, unit, short = false) {
  if (v == null || Number.isNaN(v)) return t("na");
  if (unit === "usd") return (v < 0 ? "-$" : "$") + (short ? compact(Math.abs(v)) : nf(0).format(Math.abs(v)));
  if (unit === "num") return compact(v);
  if (unit === "pct") return pctStr(nf(1).format(v));
  if (unit === "dec") return nf(2).format(v);
  return nf(1).format(v);
}
// locale-correct percent placement: EN "5%", TR "%5", DE/FR/ES "5 %"
const pctStr = (n) => { const p = new Intl.NumberFormat(loc(), { style: "percent" }).format(0.05).replace(/\d/g, "#").replace("#", n.replace(/^-/, ""));
  return (n.startsWith("-") ? "-" : "") + p; };
const pct = (v) => (v > 0 ? "+" : "") + pctStr(nf(1).format(v));

/* ---------- data ---------- */
async function getJSON(p) { const r = await fetch(p); if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`); return r.json(); }
const series = (code) => (S.cache[code] ??= getJSON(`data/${encodeURIComponent(code)}.json`));
const last = (s) => (s && s.length ? s[s.length - 1] : null);
function atOrAfter(s, year) { return s?.find((p) => p[0] >= year) || null; }

/* ---------- URL state ---------- */
function readURL() {
  const q = new URLSearchParams(location.search);
  const c = (q.get("c") || "").toUpperCase().split(",").filter((x) => S.countries[x]);
  S.sel = [...new Set(c)].slice(0, MAX);
  if (S.sel.length < 2) S.sel = DEFAULT.filter((x) => S.countries[x]);
  const ind = q.get("ind"); if (ind && indMeta(ind)) S.ind = ind;
  const l = q.get("lang") || localStorage.getItem("wc-lang"); if (l in I18N) S.lang = l;
  if (["5", "10", "all"].includes(q.get("range"))) S.range = q.get("range");
  if (["actual", "index"].includes(q.get("mode"))) S.mode = q.get("mode");
}
function writeURL() {
  const q = new URLSearchParams({ c: S.sel.join(","), ind: S.ind, lang: S.lang, range: S.range, mode: S.mode });
  history.replaceState(null, "", `${location.pathname}?${q.toString().replace(/%2C/g, ",")}`);
}

/* ---------- UI ---------- */
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("show"), 1600);
}
function pressed(sel, attr, val) { document.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[attr] === val))); }

function renderTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  const b = $("#theme"); b.innerHTML = dark ? ICON.sun : ICON.moon; b.title = b.ariaLabel = t(dark ? "themeDark" : "themeLight");
}

function renderStatic() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
  renderLangMenu(); pressed("[data-range]", "range", S.range); pressed("[data-mode]", "mode", S.mode);
  const full = S.sel.length >= MAX, inp = $("#search");
  inp.disabled = full; inp.placeholder = full ? t("full") : t("search");
  const hint = $("#limitHint"); hint.hidden = !full; hint.textContent = full ? t("full") : "";
  const groups = Object.entries(S.categories).map(([k, n]) =>
    `<optgroup label="${esc(catName(k))}">${S.indicators.filter((i) => i.category === k).map((i) => `<option value="${i.code}">${esc(iname(i))}</option>`).join("")}</optgroup>`);
  $("#indicator").innerHTML = groups.join(""); $("#indicator").value = S.ind;
  $("#chips").innerHTML = S.sel.map((c, i) => `<span class="chip" style="--cc:${color(i)}"><i></i>${esc(cname(c))}<button type="button" data-rm="${c}" aria-label="${t("remove")} ${esc(cname(c))}">${ICON.x}</button></span>`).join("");
  $("#presets").innerHTML = PRESETS.map((p) => `<button type="button" class="pill" data-preset="${p.join(",")}">${p.map((c) => S.countries[c]?.iso2 === "GB" ? "UK" : S.countries[c]?.iso2).join(" · ")}</button>`).join("");
  $("#tabs").innerHTML = [["all", t("tabAll")], ...Object.keys(S.categories).map((k) => [k, catName(k)])]
    .map(([k, n]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === S.tab}">${esc(n)}</button>`).join("");
  if (S.meta) $("#updated").textContent = new Date(S.meta.updated).toLocaleDateString(loc(), { year: "numeric", month: "long", day: "numeric" });
  const names = S.sel.map(cname);
  document.title = `${names.join(` ${t("vs")} `)} — World Compare`;
  document.querySelector('meta[property="og:title"]').content = document.title;
  renderTheme();
}

function renderIdentity() {
  $("#identity").innerHTML = S.sel.map((c, i) => {
    const x = S.countries[c], cur = x.currency;
    const cont = CONTINENTS[S.lang]?.[x.continent] || x.continent;
    return `<article class="id-card" style="--cc:${color(i)}"><div class="nm"><span class="flag" aria-hidden="true">${x.flag || "🏳"}</span>${esc(cname(c))}</div><dl>
      <dt>${t("capital")}</dt><dd>${esc(x.capital || "–")}</dd>
      <dt>${t("continent")}</dt><dd>${esc(cont || "–")}</dd>
      <dt>${t("currency")}</dt><dd>${cur ? esc(`${cur.code}${cur.symbol ? " " + cur.symbol : ""}`) : "–"}</dd>
      <dt>${t("area")}</dt><dd>${x.area ? nf(0).format(x.area) + " km²" : "–"}</dd></dl></article>`;
  }).join("");
}

function tenYear(s) {
  const l = last(s); if (!l) return null;
  const b = atOrAfter(s, l[0] - 10); if (!b || b[0] === l[0]) return null;
  return { from: b, to: l, years: l[0] - b[0], pct: b[1] !== 0 ? ((l[1] - b[1]) / Math.abs(b[1])) * 100 : null, pts: l[1] - b[1] };
}

function renderKPIs(data, ind) {
  $("#kpis").innerHTML = S.sel.map((c, i) => {
    const s = data[c], l = last(s), ch = tenYear(s);
    let sub = t("na");
    if (l) {
      sub = `${l[0]}`;
      if (ch) {
        const val = ind.unit === "pct" ? `${ch.pts > 0 ? "+" : ""}${nf(1).format(ch.pts)} ${t("pp")}` : ch.pct != null ? pct(ch.pct) : "–";
        const good = ind.higherIsBetter == null ? "" : (ch.pts > 0) === ind.higherIsBetter ? "up" : "down";
        sub += ` · <span class="${good}">${val}</span> <span title="${t("change10")}">${ch.from[0]}–${ch.to[0]}</span>`;
      }
    }
    return `<div class="kpi" style="--cc:${color(i)}"><div class="k-name">${esc(cname(c))}</div><div class="k-val">${l ? fmt(l[1], ind.unit) : "–"}</div><div class="k-sub">${sub}</div></div>`;
  }).join("");
}

function renderInsights(data, ind) {
  const latest = S.sel.map((c) => ({ c, l: last(data[c]) })).filter((x) => x.l);
  const out = [];
  if (latest.length >= 2) {
    const lowerBetter = ind.higherIsBetter === false;
    const sorted = [...latest].sort((a, b) => (lowerBetter ? a.l[1] - b.l[1] : b.l[1] - a.l[1]));
    const top = sorted[0], bot = sorted[sorted.length - 1];
    const lead = I18N[S.lang].lead(esc(cname(top.c)), fmt(top.l[1], ind.unit), top.l[0], ind.higherIsBetter != null);
    let second = "";
    if (["usd", "num"].includes(ind.unit) && bot.l[1] > 0 && top.l[1] / bot.l[1] >= 1.15)
      second = I18N[S.lang].ratio(cname(top.c), esc(cname(bot.c)), nf(1).format(top.l[1] / bot.l[1]));
    else if (top.c !== bot.c)
      second = I18N[S.lang].gap(cname(top.c), esc(cname(bot.c)), ind.unit === "pct" ? `${nf(1).format(Math.abs(top.l[1] - bot.l[1]))} ${t("pp")}` : fmt(Math.abs(top.l[1] - bot.l[1]), ind.unit));
    out.push(`${lead} ${second}`);
    const ch = S.sel.map((c) => ({ c, ch: tenYear(data[c]) })).filter((x) => x.ch);
    if (ch.length) {
      const usePts = ind.unit === "pct" || ch.some((x) => x.ch.pct == null);
      const best = ch.reduce((a, b) => (Math.abs(usePts ? b.ch.pts : b.ch.pct) > Math.abs(usePts ? a.ch.pts : a.ch.pct) ? b : a));
      const n = best.ch.years;
      out.push(usePts ? I18N[S.lang].fastestPts(esc(cname(best.c)), (best.ch.pts > 0 ? "+" : "") + nf(1).format(best.ch.pts), n)
        : I18N[S.lang].fastest(esc(cname(best.c)), pct(best.ch.pct), n));
    }
  } else out.push(t("noData"));
  $("#insights").innerHTML = out.map((p) => `<p>${p}</p>`).join("");
}

function chartData(data) {
  let years = [...new Set(S.sel.flatMap((c) => (data[c] || []).map((p) => p[0])))].sort((a, b) => a - b);
  if (S.range !== "all" && years.length) { const maxY = years[years.length - 1]; years = years.filter((y) => y > maxY - +S.range); }
  // index base: first year in window where every selected country (with data in window) has a value
  let base = years[0];
  if (S.mode === "index") {
    const maps = S.sel.map((c) => new Map(data[c] || [])).filter((m) => years.some((y) => m.has(y)));
    base = years.find((y) => maps.every((m) => m.has(y) && m.get(y) !== 0)) ?? years[0];
    years = years.filter((y) => y >= base);
  }
  const datasets = S.sel.map((c, i) => {
    const m = new Map(data[c] || []); const b = m.get(base);
    const vals = years.map((y) => { const v = m.get(y); if (v == null) return null; return S.mode === "index" ? (b ? (v / b) * 100 : null) : v; });
    return { label: cname(c), data: vals, borderColor: color(i), backgroundColor: color(i), borderWidth: 2.25, pointRadius: years.length > 12 ? 0 : 3,
      pointHoverRadius: 5, spanGaps: true, tension: 0.25 };
  });
  return { years, datasets, base };
}

async function renderChart(data, ind) {
  $("#chartTitle").textContent = iname(ind);
  const { years, datasets, base } = chartData(data);
  $("#chartSub").textContent = S.mode === "index" ? t("indexSub")(base) : `${t("actualSub")} · ${years[0] ?? ""}–${years[years.length - 1] ?? ""}`;
  if (!window.Chart) return;
  const fg = cssVar("--color-muted-foreground"), grid = cssVar("--color-border");
  const yfmt = (v) => (S.mode === "index" ? nf(0).format(v) : fmt(v, ind.unit, true));
  Chart.defaults.font.family = cssVar("--font-sans");
  S.chart?.destroy();
  S.chart = new Chart($("#chart"), {
    type: "line", data: { labels: years, datasets },
    options: {
      responsive: true, maintainAspectRatio: false, animation: reduceMotion.matches ? false : { duration: 250 }, devicePixelRatio: Math.max(2, window.devicePixelRatio || 1),
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { position: "top", align: "start", labels: { color: cssVar("--color-foreground"), usePointStyle: true, pointStyle: "circle", boxWidth: 8, boxHeight: 8, pointStyleWidth: 9, font: { family: "Fira Sans", weight: 600 } } },
        tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${c.parsed.y == null ? t("na") : S.mode === "index" ? nf(1).format(c.parsed.y) : fmt(c.parsed.y, ind.unit)}` } },
      },
      scales: {
        x: { ticks: { color: fg, maxRotation: 0, autoSkipPadding: 12 }, grid: { display: false }, border: { color: grid } },
        y: { ticks: { color: fg, callback: yfmt }, grid: { color: grid }, border: { display: false } },
      },
    },
  });
}

async function renderTable() {
  const inds = S.indicators.filter((i) => S.tab === "all" || i.category === S.tab);
  const all = await Promise.all(inds.map((i) => series(i.code)));
  const head = `<thead><tr><th>${t("indicatorCol")}</th>${S.sel.map((c, i) => `<th style="--cc:${color(i)}" title="${esc(cname(c))}"><span></span><b class="full">${esc(cname(c))}</b><b class="short">${c}</b></th>`).join("")}</tr></thead>`;
  S.tableRows = inds.map((ind, k) => ({ ind, vals: S.sel.map((c) => last(all[k][c])) }));
  const rows = S.tableRows.map(({ ind, vals }) => {
    let leadIdx = -1;
    if (ind.higherIsBetter != null) {
      const v = vals.map((x) => (x ? x[1] : null)); const ok = v.filter((x) => x != null);
      if (ok.length > 1) { const tgt = ind.higherIsBetter ? Math.max(...ok) : Math.min(...ok); leadIdx = v.indexOf(tgt); }
    }
    return `<tr data-ind="${ind.code}" class="${ind.code === S.ind ? "active" : ""}"><td>${esc(iname(ind))}</td>${vals.map((v, i) =>
      v ? `<td class="${i === leadIdx ? "lead" : ""}">${fmt(v[1], ind.unit)}<span class="yr">${v[0]}</span></td>` : `<td class="muted">${t("na")}</td>`).join("")}</tr>`;
  }).join("");
  $("#table").innerHTML = head + `<tbody>${rows}</tbody>`;
}

async function render() {
  writeURL(); renderStatic(); renderIdentity();
  const ind = indMeta(S.ind); const data = await series(S.ind);
  renderKPIs(data, ind); renderInsights(data, ind);
  await Promise.all([renderChart(data, ind), renderTable()]);
}

/* ---------- exports ---------- */
function download(name, href) { const a = Object.assign(document.createElement("a"), { href, download: name }); document.body.append(a); a.click(); a.remove(); }
const slug = () => `${S.sel.join("-")}_${S.ind}`;

function exportPNG() {
  if (!S.chart) return;
  const src = S.chart.canvas, scale = src.width / src.clientWidth, pad = 28 * scale;
  const W = src.width + pad * 2, H = src.height + pad * 2 + 70 * scale;
  const cv = Object.assign(document.createElement("canvas"), { width: W, height: H }); const g = cv.getContext("2d");
  g.fillStyle = cssVar("--color-card"); g.fillRect(0, 0, W, H);
  g.fillStyle = cssVar("--color-heading"); g.font = `700 ${20 * scale}px "Fira Sans", system-ui, sans-serif`; g.textBaseline = "top";
  g.fillText($("#chartTitle").textContent, pad, pad);
  g.fillStyle = cssVar("--color-muted-foreground"); g.font = `500 ${12 * scale}px "Fira Sans", sans-serif`;
  g.fillText($("#chartSub").textContent, pad, pad + 28 * scale);
  g.drawImage(src, pad, pad + 50 * scale);
  g.fillText(`Source: World Bank Open Data (CC BY 4.0) · ${S.ind} · World Compare`, pad, H - pad + 4 * scale);
  download(`world-compare_${slug()}.png`, cv.toDataURL("image/png"));
}

function exportCSV() {
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const lines = [["indicator_code", "indicator", ...S.sel.flatMap((c) => [`${c}_value`, `${c}_year`])].map(q).join(",")];
  for (const { ind, vals } of S.tableRows || []) lines.push([ind.code, iname(ind), ...vals.flatMap((v) => (v ? [v[1], v[0]] : ["", ""]))].map(q).join(","));
  const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob); download(`world-compare_${S.sel.join("-")}_${S.tab}.csv`, url); setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* ---------- language menu ---------- */
function renderLangMenu() {
  $("#langCode").textContent = S.lang.toUpperCase();
  $("#langBtn").setAttribute("aria-label", `${t("language")}: ${LANGS[S.lang].label}`);
  $("#langMenu").innerHTML = Object.entries(LANGS).map(([k, v]) =>
    `<li role="none"><button type="button" role="menuitemradio" lang="${k}" data-lang="${k}" aria-checked="${k === S.lang}"><span>${v.label}</span><span class="code">${k.toUpperCase()}</span></button></li>`).join("");
}
function setupLangMenu() {
  const btn = $("#langBtn"), menu = $("#langMenu");
  const items = () => [...menu.querySelectorAll("button")];
  const open = (focusSel = true) => { menu.hidden = false; btn.setAttribute("aria-expanded", "true");
    if (focusSel) (menu.querySelector('[aria-checked="true"]') || items()[0]).focus(); };
  const close = (refocus) => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (refocus) btn.focus(); };
  btn.addEventListener("click", () => (menu.hidden ? open() : close()));
  btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); } });
  menu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b) return;
    S.lang = b.dataset.lang; localStorage.setItem("wc-lang", S.lang); close(true); render();
  });
  menu.addEventListener("keydown", (e) => {
    const list = items(), i = list.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
    else if (e.key === "Home") { e.preventDefault(); list[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); list[list.length - 1].focus(); }
    else if (e.key === "Escape" || e.key === "Tab") close(e.key === "Escape");
  });
  document.addEventListener("click", (e) => { if (!menu.hidden && !e.target.closest(".lang")) close(false); });
}

/* ---------- search ---------- */
function setupSearch() {
  const input = $("#search"), list = $("#results"); let items = [], active = -1;
  const norm = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; };
  const draw = () => {
    const q = norm(input.value.trim());
    items = Object.keys(S.countries).filter((c) => !S.sel.includes(c)).map((c) => [c, cname(c)])
      .filter(([c, n]) => !q || norm(n).includes(q) || norm(S.countries[c].name).includes(q) || c.toLowerCase() === q)
      .sort((a, b) => a[1].localeCompare(b[1], S.lang)).slice(0, 60);
    list.innerHTML = items.map(([c, n], i) => `<li role="option" id="opt${i}" data-c="${c}" aria-selected="${i === active}">${S.countries[c].flag || ""} ${esc(n)}</li>`).join("");
    list.hidden = !items.length; input.setAttribute("aria-expanded", String(!list.hidden));
  };
  const pick = (c) => { if (S.sel.length >= MAX) return toast(t("full")); S.sel.push(c); input.value = ""; close(); render().then(() => !input.disabled && input.focus()); };
  input.addEventListener("input", () => { active = -1; draw(); });
  input.addEventListener("focus", draw);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { active = Math.min(active + 1, items.length - 1); draw(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { active = Math.max(active - 1, 0); draw(); e.preventDefault(); }
    else if (e.key === "Enter" && items.length) { pick(items[Math.max(active, 0)][0]); e.preventDefault(); }
    else if (e.key === "Escape") close();
    list.querySelector(`#opt${active}`)?.scrollIntoView({ block: "nearest" });
  });
  list.addEventListener("mousedown", (e) => { const li = e.target.closest("li"); if (li) { e.preventDefault(); pick(li.dataset.c); } });
  input.addEventListener("blur", close);
}

/* ---------- init ---------- */
async function init() {
  try {
    let ind;
    [S.countries, ind, S.meta] = await Promise.all(["countries", "indicators", "meta"].map((f) => getJSON(`data/${f}.json`)));
    S.indicators = ind.indicators; S.categories = ind.categories;
  } catch (e) { $("main").innerHTML = `<p class="card">${esc(I18N[S.lang]?.loadError || "Could not load data")}: ${esc(e.message)}</p>`; return; }
  readURL(); setupSearch();
  $("#indicator").addEventListener("change", (e) => { S.ind = e.target.value; render(); });
  $("#table").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-ind]"); if (tr) { S.ind = tr.dataset.ind; render(); } });
  $("#tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { S.tab = b.dataset.tab; renderStatic(); renderTable(); } });
  $("#chips").addEventListener("click", (e) => {
    const c = e.target.closest("[data-rm]")?.dataset.rm; if (!c) return;
    if (S.sel.length <= 2) return toast(t("min"));
    S.sel = S.sel.filter((x) => x !== c); render();
  });
  $("#presets").addEventListener("click", (e) => { const b = e.target.closest("[data-preset]"); if (b) { S.sel = b.dataset.preset.split(",").filter((c) => S.countries[c]); render(); } });
  $("#surprise").addEventListener("click", () => {
    const pool = INTERESTING.filter((c) => S.countries[c]);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    S.sel = pool.slice(0, 3); render();
  });
  setupLangMenu();
  document.querySelectorAll("[data-range]").forEach((b) => b.addEventListener("click", () => { S.range = b.dataset.range; render(); }));
  document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { S.mode = b.dataset.mode; render(); }));
  $("#theme").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; localStorage.setItem("wc-theme", next); render();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("wc-theme")) { document.documentElement.dataset.theme = e.matches ? "dark" : "light"; render(); }
  });
  $("#png").addEventListener("click", exportPNG);
  $("#csv").addEventListener("click", exportCSV);
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: location.href }); document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    toast(t("copied"));
  });
  await render();
  document.fonts?.ready.then(() => S.chart?.update());
}
init();
