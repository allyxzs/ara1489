// pagina.ts — trilingual launch-coast notebook page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Brazilian Space Notebook",
    subtitle: "A notebook for the Brazilian space program: INPE, Alcântara and Barreira do Inferno — missions, orbits and the equatorial launch advantage.",
    coast: "Green launch coast · local only",
    entries: "Notebook timeline",
    summary: "Notebook summary",
    entryCount: "Entries recorded",
    span: "Years covered",
    successRate: "Success rate (flown)",
    avgCompleteness: "Average completeness",
    sites: "Reference launch sites — Earth rotation assist",
    siteName: "Site", latitude: "Latitude", assist: "Rotation assist", bonus: "Bonus vs Cape Canaveral",
    gaps: "Notebook gaps to fill",
    noGaps: "No gaps — every entry looks complete.",
    completeness: "complete",
    regime: "Orbit", altitude: "Altitude", mass: "Mass", partner: "Partner",
    heaviest: "Heaviest entry", highest: "Highest entry", bestAssist: "Best rotation assist",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo entries",
    analyzeTitle: "Add your own notebook entry",
    analyzeHint: "Describe a mission, satellite or research note; nothing leaves this machine.",
    fName: "Name", fProgram: "Program", fKind: "Kind", fYear: "Year", fStatus: "Status",
    fSite: "Site (e.g. Alcântara)", fAltitude: "Altitude (km)", fMass: "Mass (kg)",
    kind_satellite: "Satellite", kind_launch: "Launch", kind_sounding: "Sounding rocket",
    kind_research: "Research", kind_station: "Ground station",
    status_planned: "Planned", status_active: "Active", status_completed: "Completed",
    status_failed: "Failed", status_cancelled: "Cancelled",
    regime_suborbital: "Suborbital", regime_LEO: "LEO (low Earth orbit)", regime_MEO: "MEO (medium orbit)",
    regime_GEO: "GEO (geostationary)", regime_beyond: "Beyond GEO", regime_none: "No orbit recorded",
    gap_planned: "Planned without site", gap_thin: "Thin note",
    gap_orbit: "Satellite without orbit", gap_failed: "Review the failure",
    analyze: "Analyze entry",
    result: "Result",
    error: "Could not analyze. Check the values and try again.",
    loading: "Loading demo entries…",
    rec_sites: "Record a launch site for every planned entry.",
    rec_orbits: "Record altitude/orbit for every satellite.",
    rec_thin: "Fill in the thinnest notebook entries.",
    rec_failed: "Write down what each failure taught the program.",
    rec_inpe: "Add INPE entries — the institute anchors the program.",
    rec_alcantara: "Add Alcântara entries — the equatorial launch coast.",
    rec_keep: "Keep the notebook updated as missions evolve.",
    limits: "Honest limits: this notebook only reasons over entries you provide, with approximate site latitudes. It does not replace INPE, AEB or other official sources, and the demo entries are fictional samples.",
    footer: "ARA 1489 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Caderno Espacial Brasileiro",
    subtitle: "Um caderno para o programa espacial brasileiro: INPE, Alcântara e Barreira do Inferno — missões, órbitas e a vantagem equatorial de lançamento.",
    coast: "Costa verde de lançamento · só local",
    entries: "Linha do tempo do caderno",
    summary: "Resumo do caderno",
    entryCount: "Registros anotados",
    span: "Anos cobertos",
    successRate: "Taxa de sucesso (voados)",
    avgCompleteness: "Completude média",
    sites: "Locais de lançamento de referência — impulso da rotação da Terra",
    siteName: "Local", latitude: "Latitude", assist: "Impulso de rotação", bonus: "Bônus vs Cabo Canaveral",
    gaps: "Lacunas do caderno para preencher",
    noGaps: "Sem lacunas — todos os registros parecem completos.",
    completeness: "completo",
    regime: "Órbita", altitude: "Altitude", mass: "Massa", partner: "Parceiro",
    heaviest: "Registro mais pesado", highest: "Registro mais alto", bestAssist: "Melhor impulso de rotação",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar registros da demo",
    analyzeTitle: "Adicione seu próprio registro",
    analyzeHint: "Descreva uma missão, satélite ou nota de pesquisa; nada sai desta máquina.",
    fName: "Nome", fProgram: "Programa", fKind: "Tipo", fYear: "Ano", fStatus: "Situação",
    fSite: "Local (ex.: Alcântara)", fAltitude: "Altitude (km)", fMass: "Massa (kg)",
    kind_satellite: "Satélite", kind_launch: "Lançamento", kind_sounding: "Foguete de sondagem",
    kind_research: "Pesquisa", kind_station: "Estação terrena",
    status_planned: "Planejado", status_active: "Ativo", status_completed: "Concluído",
    status_failed: "Falhou", status_cancelled: "Cancelado",
    regime_suborbital: "Suborbital", regime_LEO: "LEO (órbita baixa)", regime_MEO: "MEO (órbita média)",
    regime_GEO: "GEO (geoestacionária)", regime_beyond: "Além da GEO", regime_none: "Sem órbita registrada",
    gap_planned: "Planejado sem local", gap_thin: "Nota fina",
    gap_orbit: "Satélite sem órbita", gap_failed: "Revisar a falha",
    analyze: "Analisar registro",
    result: "Resultado",
    error: "Não foi possível analisar. Confira os valores e tente de novo.",
    loading: "Carregando registros da demo…",
    rec_sites: "Registre um local de lançamento para cada item planejado.",
    rec_orbits: "Registre altitude/órbita de cada satélite.",
    rec_thin: "Complete os registros mais finos do caderno.",
    rec_failed: "Anote o que cada falha ensinou ao programa.",
    rec_inpe: "Adicione registros do INPE — o instituto ancora o programa.",
    rec_alcantara: "Adicione registros de Alcântara — a costa equatorial de lançamento.",
    rec_keep: "Mantenha o caderno atualizado conforme as missões evoluem.",
    limits: "Limites honestos: este caderno só raciocina sobre registros que você fornece, com latitudes aproximadas dos locais. Não substitui o INPE, a AEB nem outras fontes oficiais, e os registros da demo são amostras fictícias.",
    footer: "ARA 1489 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Cuaderno Espacial Brasileño",
    subtitle: "Un cuaderno para el programa espacial brasileño: INPE, Alcântara y Barreira do Inferno — misiones, órbitas y la ventaja ecuatorial de lanzamiento.",
    coast: "Costa verde de lanzamiento · solo local",
    entries: "Línea de tiempo del cuaderno",
    summary: "Resumen del cuaderno",
    entryCount: "Registros anotados",
    span: "Años cubiertos",
    successRate: "Tasa de éxito (volados)",
    avgCompleteness: "Completitud media",
    sites: "Sitios de lanzamiento de referencia — impulso de la rotación terrestre",
    siteName: "Sitio", latitude: "Latitud", assist: "Impulso de rotación", bonus: "Bono vs Cabo Cañaveral",
    gaps: "Huecos del cuaderno por completar",
    noGaps: "Sin huecos: todos los registros parecen completos.",
    completeness: "completo",
    regime: "Órbita", altitude: "Altitud", mass: "Masa", partner: "Socio",
    heaviest: "Registro más pesado", highest: "Registro más alto", bestAssist: "Mejor impulso de rotación",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar registros de la demo",
    analyzeTitle: "Añade tu propio registro",
    analyzeHint: "Describe una misión, satélite o nota de investigación; nada sale de esta máquina.",
    fName: "Nombre", fProgram: "Programa", fKind: "Tipo", fYear: "Año", fStatus: "Estado",
    fSite: "Sitio (ej.: Alcântara)", fAltitude: "Altitud (km)", fMass: "Masa (kg)",
    kind_satellite: "Satélite", kind_launch: "Lanzamiento", kind_sounding: "Cohete sonda",
    kind_research: "Investigación", kind_station: "Estación terrena",
    status_planned: "Planificado", status_active: "Activo", status_completed: "Completado",
    status_failed: "Falló", status_cancelled: "Cancelado",
    regime_suborbital: "Suborbital", regime_LEO: "LEO (órbita baja)", regime_MEO: "MEO (órbita media)",
    regime_GEO: "GEO (geoestacionaria)", regime_beyond: "Más allá de GEO", regime_none: "Sin órbita registrada",
    gap_planned: "Planificado sin sitio", gap_thin: "Nota fina",
    gap_orbit: "Satélite sin órbita", gap_failed: "Revisar el fallo",
    analyze: "Analizar registro",
    result: "Resultado",
    error: "No se pudo analizar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando registros de la demo…",
    rec_sites: "Registra un sitio de lanzamiento para cada elemento planificado.",
    rec_orbits: "Registra la altitud/órbita de cada satélite.",
    rec_thin: "Completa los registros más finos del cuaderno.",
    rec_failed: "Anota lo que cada fallo enseñó al programa.",
    rec_inpe: "Añade registros del INPE: el instituto ancla el programa.",
    rec_alcantara: "Añade registros de Alcântara: la costa ecuatorial de lanzamiento.",
    rec_keep: "Mantén el cuaderno actualizado a medida que evolucionan las misiones.",
    limits: "Límites honestos: este cuaderno solo razona sobre registros que tú proporcionas, con latitudes aproximadas de los sitios. No reemplaza al INPE, la AEB ni otras fuentes oficiales, y los registros de la demo son muestras ficticias.",
    footer: "ARA 1489 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1489 · Brazilian Space Notebook</title>
<style>
:root{--bg:#05120a;--panel:rgba(13,36,22,.72);--panel2:rgba(18,48,29,.6);--line:#1f4d30;--green:#4ade80;--green2:#16a34a;--text:#dcfce7;--muted:#93b89d;--yellow:#facc15;--red:#f87171;--sea:#0b3b4d}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 480px at 88% -10%,#14532d 0,transparent 60%),radial-gradient(760px 460px at -12% 34%,#0b3b4d55 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1160px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{min-width:min(100%,340px);flex:1}
h1{margin:0;font-size:clamp(27px,5vw,42px);letter-spacing:-.02em}h1 .n{color:var(--green)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--green);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--green);color:#052e16}
.coast{margin:22px 0 6px;border:1px solid var(--line);border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#07271a,#05120a);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.coast svg{display:block;width:100%;height:auto}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:20px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:36px;font-weight:800;color:var(--green);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.timeline{position:relative;margin-left:10px;padding-left:30px;border-left:3px solid var(--line);display:flex;flex-direction:column;gap:14px}
.entry{position:relative;background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:18px;padding:14px 18px}
.entry:before{content:"";position:absolute;left:-42px;top:20px;width:17px;height:17px;border-radius:50%;background:var(--bg);border:4px solid var(--green);box-shadow:0 0 14px rgba(74,222,128,.65)}
.entry.failed:before{border-color:var(--red);box-shadow:0 0 14px rgba(248,113,113,.6)}
.entry.planned:before{border-color:var(--yellow);box-shadow:0 0 14px rgba(250,204,21,.55)}
.entry .year{font-size:26px;font-weight:850;color:var(--green);line-height:1}
.entry .name{font-size:17px;font-weight:750;margin:3px 0 6px;overflow-wrap:anywhere}
.badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin:0 6px 6px 0;color:var(--green)}
.badge.st-failed{color:var(--red)}.badge.st-planned{color:var(--yellow)}
.meter{height:8px;border-radius:99px;background:#0a2414;margin:8px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--green2),var(--green))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65}.rows b{color:var(--text)}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:9px 10px;text-align:left;border-bottom:1px solid var(--line);overflow-wrap:anywhere}
th{color:var(--muted);font-weight:650}td.num{font-variant-numeric:tabular-nums;color:var(--green);font-weight:700}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px;overflow-x:auto}
.gaps{display:flex;flex-direction:column;gap:9px}
.gap{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.gap .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input,select{background:#081a0f;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--green);color:#052e16;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--green);border:1px solid var(--green2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand">
    <h1><span class="n">ARA 1489</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="coast"></span>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<div class="coast" aria-hidden="true">
<svg viewBox="0 0 1160 210" role="img">
  <defs><linearGradient id="sea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b3b4d"/><stop offset="1" stop-color="#0e5a6d"/></linearGradient>
  <linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#166534"/><stop offset="1" stop-color="#052e16"/></linearGradient></defs>
  <rect width="1160" height="210" fill="#07271a"/>
  <path d="M0,150 C220,118 360,168 560,138 C760,108 920,150 1160,120 L1160,210 L0,210 Z" fill="url(#land)"/>
  <path d="M0,150 C220,118 360,168 560,138 C760,108 920,150 1160,120" fill="none" stroke="#4ade80" stroke-width="3"/>
  <path d="M0,0 L1160,0 L1160,120 C920,150 760,108 560,138 C360,168 220,118 0,150 Z" fill="url(#sea)" opacity=".45"/>
  <g fill="#dcfce7"><circle cx="90" cy="34" r="2"/><circle cx="240" cy="58" r="1.6"/><circle cx="430" cy="26" r="2"/><circle cx="640" cy="48" r="1.6"/><circle cx="850" cy="30" r="2"/><circle cx="1040" cy="56" r="1.6"/></g>
  <path d="M300,140 C470,40 760,18 1080,44" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-dasharray="9 8" stroke-linecap="round"/>
  <circle cx="300" cy="140" r="7" fill="#4ade80"/>
  <g transform="translate(1080,44) rotate(78)"><path d="M0,-16 C7,-6 7,8 0,16 C-7,8 -7,-6 0,-16Z" fill="#dcfce7"/><circle cx="0" cy="-4" r="3.4" fill="#16a34a"/><path d="M-6,12 L-14,22 L-3,18Z M6,12 L14,22 L3,18Z" fill="#4ade80"/></g>
  <text x="300" y="172" fill="#dcfce7" font-family="system-ui,sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Alcântara · 2.3°S</text>
  <text x="760" y="196" fill="#93b89d" font-family="system-ui,sans-serif" font-size="13">INPE · AEB · CLBI</text>
</svg>
</div>

<section class="stats" id="stats"></section>

<h2 data-i18n="entries"></h2>
<div class="timeline" id="timeline"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="sites"></h2>
<div class="panel"><table><thead><tr>
  <th data-i18n="siteName"></th><th data-i18n="latitude"></th><th data-i18n="assist"></th><th data-i18n="bonus"></th>
</tr></thead><tbody id="sites"></tbody></table></div>

<h2 data-i18n="gaps"></h2>
<div class="gaps" id="gaps"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="analyzeTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="analyzeHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My satellite note"></label>
    <label><span data-i18n="fProgram"></span><input id="f-program" value="INPE"></label>
    <label><span data-i18n="fKind"></span><select id="f-kind">
      <option value="satellite" data-i18n="kind_satellite"></option>
      <option value="launch" data-i18n="kind_launch"></option>
      <option value="sounding" data-i18n="kind_sounding"></option>
      <option value="research" data-i18n="kind_research"></option>
      <option value="station" data-i18n="kind_station"></option></select></label>
    <label><span data-i18n="fYear"></span><input id="f-year" type="number" step="1" value="2027"></label>
    <label><span data-i18n="fStatus"></span><select id="f-status">
      <option value="planned" data-i18n="status_planned"></option>
      <option value="active" data-i18n="status_active"></option>
      <option value="completed" data-i18n="status_completed"></option>
      <option value="failed" data-i18n="status_failed"></option>
      <option value="cancelled" data-i18n="status_cancelled"></option></select></label>
    <label><span data-i18n="fSite"></span><input id="f-site" value="Alcântara"></label>
    <label><span data-i18n="fAltitude"></span><input id="f-altitude" type="number" step="any" value="550"></label>
    <label><span data-i18n="fMass"></span><input id="f-mass" type="number" step="any" value="120"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="analyze"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1489-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"record-launch-sites":"rec_sites","record-orbits":"rec_orbits","fill-thin-notes":"rec_thin","review-failures":"rec_failed","add-inpe-entries":"rec_inpe","add-alcantara-entries":"rec_alcantara","keep-notebook-updated":"rec_keep"};
var GAP = {"planned-without-site":"gap_planned","thin-note":"gap_thin","satellite-without-orbit":"gap_orbit","failed-review":"gap_failed"};
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1489 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.entryCount, t("entryCount")) +
    stat(s.yearSpan[0] + "–" + s.yearSpan[1], t("span")) +
    stat((s.successRatePct === null ? "—" : s.successRatePct + "%"), t("successRate")) +
    stat(s.averageCompleteness + "%", t("avgCompleteness"));
  document.getElementById("timeline").innerHTML = demo.entries.map(function(e){
    var rows = t("regime") + " <b>" + t("regime_" + e.regime) + "</b>";
    if (e.altitudeKm !== undefined) rows += " · " + t("altitude") + " <b>" + e.altitudeKm + " km</b>";
    if (e.massKg !== undefined) rows += " · " + t("mass") + " <b>" + e.massKg + " kg</b>";
    if (e.rotationAssistMs !== null) rows += "<br>" + t("assist") + " <b>" + e.rotationAssistMs + " m/s</b> (" + (e.bonusVsCapeMs >= 0 ? "+" : "") + e.bonusVsCapeMs + " m/s)";
    if (e.note) rows += "<br>" + esc(e.note);
    return '<article class="entry ' + e.status + '"><div class="year">' + e.year + '</div>' +
      '<div class="name">' + esc(e.name) + '</div>' +
      '<span class="badge">' + esc(e.program) + '</span><span class="badge">' + t("kind_" + e.kind) + '</span>' +
      '<span class="badge st-' + e.status + '">' + t("status_" + e.status) + '</span>' +
      (e.site ? '<span class="badge">' + esc(e.site) + '</span>' : "") +
      '<div class="meter"><i style="width:' + e.completeness + '%"></i></div>' +
      '<div class="rows">' + e.completeness + "% " + t("completeness") + "<br>" + rows + "</div></article>";
  }).join("");
  document.getElementById("sites").innerHTML = s.referenceSites.map(function(r){
    return "<tr><td>" + esc(r.name) + '</td><td class="num">' + r.latitudeDeg + '°</td><td class="num">' +
      r.rotationAssistMs + ' m/s</td><td class="num">' + (r.bonusVsCapeMs >= 0 ? "+" : "") + r.bonusVsCapeMs + " m/s</td></tr>";
  }).join("");
  document.getElementById("gaps").innerHTML = demo.gaps.length ? demo.gaps.map(function(g){
    return '<div class="gap"><b>' + esc(g.entryId) + " · " + t(GAP[g.type] || g.type) + '</b><span class="det">' + esc(g.detail) + "</span></div>";
  }).join("") : '<p class="muted">' + t("noGaps") + "</p>";
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("heaviest") + " <b>" + esc(s.heaviestEntryId || "—") + "</b><br>" +
    t("highest") + " <b>" + esc(s.highestEntryId || "—") + "</b><br>" +
    t("bestAssist") + " <b>" + esc(s.bestAssistEntryId || "—") + "</b></div>" +
    "<h3>" + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return "<li>" + t(REC[r] || r) + "</li>"; }).join("") + "</ul>";
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("timeline").innerHTML = '<p class="muted">' + t("error") + "</p>"; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1489-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var entry = { id: "X1", name: document.getElementById("f-name").value,
    program: document.getElementById("f-program").value,
    kind: document.getElementById("f-kind").value, year: num("f-year"),
    status: document.getElementById("f-status").value,
    site: document.getElementById("f-site").value,
    altitudeKm: num("f-altitude"), massKg: num("f-mass") };
  fetch("/api/analyze", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ entries: [entry] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var e = d.entries[0];
      var lines = [t("result") + ": " + e.name + " (" + e.year + ")",
        t("regime") + ": " + t("regime_" + e.regime),
        e.completeness + "% " + t("completeness")];
      if (e.rotationAssistMs !== null) lines.push(t("assist") + ": " + e.rotationAssistMs + " m/s (" + (e.bonusVsCapeMs >= 0 ? "+" : "") + e.bonusVsCapeMs + " m/s)");
      d.gaps.forEach(function(g){ lines.push(t(GAP[g.type] || g.type)); });
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
