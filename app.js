"use strict";
const I18N = {
  tr: { pick: "Ülke seçin (2–3)", indicator: "Gösterge", copy: "Linki Kopyala", copied: "Link kopyalandı",
    summary: "Güncel özet (en son mevcut yıl)", source: "Veri kaynağı", updated: "Son güncelleme",
    search: "Ülke ara…", max: "En fazla 3 ülke seçilebilir", min: "En az 2 ülke gerekli", na: "veri yok",
    remove: "Kaldır", country: "Gösterge" },
  en: { pick: "Pick countries (2–3)", indicator: "Indicator", copy: "Copy Link", copied: "Link copied",
    summary: "Latest summary (most recent available year)", source: "Data source", updated: "Last updated",
    search: "Search country…", max: "You can select up to 3 countries", min: "At least 2 countries required",
    na: "n/a", remove: "Remove", country: "Indicator" },
};
const DEFAULT = ["TUR", "DEU", "JPN"];
const COLORS = ["--c0", "--c1", "--c2"];
const $ = (s) => document.querySelector(s);
const S = { lang: "tr", sel: [], ind: "NY.GDP.PCAP.CD", countries: {}, indicators: [], cache: {}, chart: null };

const t = (k) => I18N[S.lang][k];
const color = (i) => getComputedStyle(document.documentElement).getPropertyValue(COLORS[i]).trim();
let dn = {};
function cname(code) {
  const c = S.countries[code]; if (!c) return code;
  if (S.lang === "en") return c.name;
  try { dn.tr ??= new Intl.DisplayNames(["tr"], { type: "region" });
    const n = /^[A-Z]{2}$/.test(c.iso2) ? dn.tr.of(c.iso2) : null; return n && n !== c.iso2 ? n : c.name;
  } catch { return c.name; }
}
const indMeta = (code) => S.indicators.find((i) => i.code === code);
function fmt(v, unit, compact = false) {
  if (v == null) return t("na");
  const loc = S.lang === "tr" ? "tr-TR" : "en-US";
  if (unit === "usd") return new Intl.NumberFormat(loc, { style: "currency", currency: "USD", maximumFractionDigits: 0, notation: compact ? "compact" : "standard" }).format(v);
  if (unit === "num") return new Intl.NumberFormat(loc, { notation: "compact", maximumFractionDigits: 1 }).format(v);
  if (unit === "pct") return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v) + "%";
  return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v);
}
async function getJSON(p) { const r = await fetch(p); if (!r.ok) throw new Error(p + " " + r.status); return r.json(); }
async function series(code) { return (S.cache[code] ??= getJSON(`data/${encodeURIComponent(code)}.json`)); }
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("show"), 1800); }

function readURL() {
  const q = new URLSearchParams(location.search);
  const c = (q.get("c") || "").toUpperCase().split(",").filter((x) => S.countries[x]);
  S.sel = [...new Set(c)].slice(0, 3); if (S.sel.length < 2) S.sel = DEFAULT.filter((x) => S.countries[x]);
  const ind = q.get("ind"); if (ind && indMeta(ind)) S.ind = ind;
  const l = q.get("lang") || localStorage.getItem("wc-lang"); if (l in I18N) S.lang = l;
}
function writeURL() {
  const q = new URLSearchParams({ c: S.sel.join(","), ind: S.ind, lang: S.lang });
  history.replaceState(null, "", `${location.pathname}?${q.toString().replace(/%2C/g, ",")}`);
}

function renderStatic() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === S.lang));
  $("#search").placeholder = t("search");
  $("#search").disabled = S.sel.length >= 3;
  $("#indicator").innerHTML = S.indicators.map((i) => `<option value="${i.code}">${i.name[S.lang]}</option>`).join("");
  $("#indicator").value = S.ind;
  $("#chips").innerHTML = S.sel.map((c, i) => `<span class="chip" style="--cc:${color(i)}">${cname(c)}<button type="button" data-rm="${c}" aria-label="${t("remove")} ${cname(c)}">×</button></span>`).join("");
  if (S.meta) $("#updated").textContent = new Date(S.meta.updated).toLocaleDateString(S.lang === "tr" ? "tr-TR" : "en-US", { year: "numeric", month: "long", day: "numeric" });
}

async function renderCards() {
  const all = await Promise.all(S.indicators.map((i) => series(i.code)));
  const head = `<thead><tr><th>${t("country")}</th>${S.sel.map((c, i) => `<th style="color:${color(i)}">${cname(c)}</th>`).join("")}</tr></thead>`;
  const rows = S.indicators.map((ind, k) => {
    const vals = S.sel.map((c) => { const s = all[k][c]; return s && s.length ? s[s.length - 1] : null; });
    return `<tr data-ind="${ind.code}" class="${ind.code === S.ind ? "active" : ""}"><td>${ind.name[S.lang]}</td>${vals.map((v) => v ? `<td>${fmt(v[1], ind.unit)}<span class="yr">${v[0]}</span></td>` : `<td>${t("na")}</td>`).join("")}</tr>`;
  }).join("");
  $("#cards").innerHTML = head + `<tbody>${rows}</tbody>`;
}

async function renderChart() {
  const ind = indMeta(S.ind); const data = await series(S.ind);
  $("#chartTitle").textContent = ind.name[S.lang];
  const years = [...new Set(S.sel.flatMap((c) => (data[c] || []).map((p) => p[0])))].sort((a, b) => a - b);
  const datasets = S.sel.map((c, i) => {
    const m = new Map(data[c] || []);
    return { label: cname(c), data: years.map((y) => m.get(y) ?? null), borderColor: color(i), backgroundColor: color(i),
      borderWidth: 2.5, pointRadius: 2, spanGaps: true, tension: 0.2 };
  });
  const fg = getComputedStyle(document.body).color;
  const grid = getComputedStyle(document.documentElement).getPropertyValue("--line").trim();
  if (!window.Chart) return;
  S.chart?.destroy();
  S.chart = new Chart($("#chart"), {
    type: "line", data: { labels: years, datasets },
    options: { responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
      plugins: { legend: { labels: { color: fg } },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${fmt(c.parsed.y, ind.unit)}` } } },
      scales: { x: { ticks: { color: fg }, grid: { color: grid } },
        y: { ticks: { color: fg, callback: (v) => fmt(v, ind.unit, true) }, grid: { color: grid } } } },
  });
}

async function render() { writeURL(); renderStatic(); await Promise.all([renderCards(), renderChart()]); }

function setupSearch() {
  const input = $("#search"), list = $("#results"); let items = [], active = -1;
  const norm = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; };
  const draw = () => {
    const q = norm(input.value.trim());
    items = Object.keys(S.countries).filter((c) => !S.sel.includes(c))
      .map((c) => [c, cname(c)]).filter(([c, n]) => !q || norm(n).includes(q) || norm(S.countries[c].name).includes(q) || c.toLowerCase() === q)
      .sort((a, b) => a[1].localeCompare(b[1], S.lang)).slice(0, 50);
    list.innerHTML = items.map(([c, n], i) => `<li role="option" id="opt${i}" data-c="${c}" aria-selected="${i === active}">${n}</li>`).join("");
    list.hidden = !items.length; input.setAttribute("aria-expanded", String(!list.hidden));
  };
  const pick = (c) => { if (S.sel.length >= 3) return toast(t("max")); S.sel.push(c); input.value = ""; close(); render(); };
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

async function init() {
  try {
    [S.countries, S.indicators, S.meta] = await Promise.all(["countries", "indicators", "meta"].map((f) => getJSON(`data/${f}.json`)));
  } catch (e) { document.querySelector("main").innerHTML = `<p>Data load error: ${e.message}</p>`; return; }
  readURL(); setupSearch();
  $("#indicator").addEventListener("change", (e) => { S.ind = e.target.value; render(); });
  $("#cards").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-ind]"); if (tr) { S.ind = tr.dataset.ind; render(); } });
  $("#chips").addEventListener("click", (e) => {
    const c = e.target.dataset.rm; if (!c) return;
    if (S.sel.length <= 2) return toast(t("min"));
    S.sel = S.sel.filter((x) => x !== c); render();
  });
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { S.lang = b.dataset.lang; localStorage.setItem("wc-lang", S.lang); render(); }));
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: location.href }); document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    toast(t("copied"));
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", render);
  render();
}
init();
