"use strict";
const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const state = {selected: null, rotation: -10, data: {}, features: [], paths: [], fog: []};
const projection = d3.geoOrthographic().translate([320,320]).scale(300).clipAngle(90);
const path = d3.geoPath(projection);
const palette = getComputedStyle(document.documentElement);
const color = name => palette.getPropertyValue("--cp-" + name).trim();
function el(tag, text, parent, cls) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  if (parent) parent.append(node);
  return node;
}
function link(parent, text, url) {
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return el("span", text + " (URL unavailable)", parent);
    const a = el("a", text, parent);
    a.href = parsed.href; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  } catch (_) { return el("span", text + " (URL unavailable)", parent); }
}
function metrics() {
  return (state.data.world.metrics || []).filter(m => m.scope === $("stream").value && m.baseline === $("baseline").value);
}
function metric(feature) { return metrics().find(m => m.country_fips === feature.properties.FIPS_10); }
function key(feature) {
  const p = feature.properties;
  return p.ISO_A2_EH === "-99" ? "NE:"+p.NE_ID : p.ISO_A2_EH;
}
function mix(a, b, t) {
  const values = s => s.startsWith("#") ? [1,3,5].map(i => parseInt(s.slice(i,i+2),16)) : (s.match(/[\d.]+/g) || []).slice(0,3).map(Number);
  const x = values(a), y = values(b);
  return `rgb(${x.map((v,i) => Math.round(v+(y[i]-v)*t)).join(",")})`;
}
function fill(m) {
  if (!m || m.state === "sparse" || m.robust_log_z == null) return color("surface-soft");
  const z = Math.max(-4, Math.min(4, m.robust_log_z));
  return mix(color("surface"), color(z < 0 ? "border-strong" : "accent"), Math.abs(z)/4);
}
function visibilityThreshold() {
  const vs = metrics().map(m => m.visibility).filter(Number.isFinite).sort((a,b) => a-b);
  return vs.length ? vs[Math.floor(vs.length/3)] : null;
}
function draw() {
  projection.rotate([state.rotation,-10]);
  $("sphere").setAttribute("d", path({type:"Sphere"}));
  const threshold = visibilityThreshold();
  state.features.forEach((f, i) => {
    const m = metric(f), d = path(f) || "";
    state.paths[i].setAttribute("d", d);
    state.paths[i].setAttribute("fill", fill(m));
    state.paths[i].classList.toggle("selected", key(f) === state.selected);
    state.fog[i].setAttribute("d", d);
    state.fog[i].setAttribute("fill", !m ? "url(#unknownHatch)" : m.visibility <= threshold ? "url(#sparseHatch)" : "none");
  });
  $("visibilityLegend").textContent = threshold == null ? "World metrics unavailable; dense hatching is missing evidence, not zero activity." :
    `Hatch when V ≤ ${threshold.toFixed(2)} (bottom third in this stream/baseline). V = log(1 + persistent hosts) × nonzero-day fraction. Country thresholds change with controls.`;
  if (state.selected) panel();
}
function select(iso, rotate=true) {
  state.selected = iso; $("country").value = iso;
  const f = state.features.find(f => key(f) === iso);
  if (f && rotate) state.rotation = -d3.geoCentroid(f)[0];
  draw();
}
function panel() {
  const root = $("reading"); root.replaceChildren();
  const f = state.features.find(f => key(f) === state.selected);
  if (!f) return;
  el("h2", f.properties.ADMIN, root);
  const m = metric(f);
  if (!m) el("p", "World observation unavailable or geography code unmapped. This is not zero activity.", root);
  else {
    el("p", `${m.state} · ${m.target_articles.toLocaleString()} distinct article URLs · ${m.target_source_hosts} target hosts · anomaly ${m.robust_log_z.toFixed(2)} · visibility ${m.visibility.toFixed(2)}`, root);
    el("p", `Baseline median ${m.baseline_median}; ${m.baseline_nonzero_days}/${m.baseline_days} nonzero days; ${m.persistent_source_hosts} persistent hosts. ${m.mad_floor_used ? "MAD regularisation floor used. " : ""}${m.state === "sparse" ? "Sparse baseline: score retained for inspection but not coloured." : Math.abs(m.robust_log_z)>4 ? "Colour clamped; score above is exact." : ""}`, root, "meta");
  }
  const spike = (state.data.world.spikes || []).find(s => s.country_fips === f.properties.FIPS_10);
  if (spike && $("stream").value === "combined" && $("baseline").value === state.data.world.recommended_baseline) {
    el("h3", "Top-15 spike: researcher's reading", root);
    el("p", spike.explanation || "Interpretation pending in author data.", root);
    (spike.examples || []).forEach(e => {
      const p = el("p", null, root, "meta");
      const meta = (e.metadata || [])[0] || {};
      link(p, meta.title || e.sourcehost, e.url);
      el("span", ` · ${e.sourcehost} · ${e.original_language || meta.language || "language unavailable"}`, p);
    });
  } else el("p", "Not listed in the author's combined, recommended-baseline top 15. This does not mean nothing happened; no spike explanation is inferred for other controls.", root, "meta");
  el("h3", "Latest captured newsroom leads", root);
  const rooms = (state.data.country.newsrooms || []).filter(n => n.country_iso2 === state.selected);
  if (!rooms.length) el("p", "No sampled newsroom for this country. Leads unavailable, not empty news.", root);
  for (const n of rooms) {
    el("h3", n.publisher, root);
    el("p", `${n.state} · ${n.language} · edition ${n.edition || "not separately identified"} · local day ${n.local_day} (${n.time_zone}) · captured ${n.captured_at}`, root, "meta");
    if (n.quality_flags.length) el("p", n.quality_flags.join(", "), root, "meta");
    if (!n.leads.length) el("p", "Homepage leads unavailable at this capture; not evidence of no reporting.", root);
    n.leads.forEach((lead, index) => {
      const row = el("article", null, root);
      link(el("p", null, row), `Captured lead ${index + 1} at ${n.publisher}`, lead.url);
      el("p", `Publication ${lead.published_at || "unknown"} · observed ${lead.observed_at || "unknown"}`, row, "meta");
    });
    if (n.homepage) link(el("p", null, root, "meta"), "Homepage source", n.homepage);
  }
  if (state.selected === "BR") {
    el("h3", "Brazil election thread", root);
    el("p", "Three retrospective daily snapshots, with claim-linked sources and explicit cutoffs, are in the Story evidence section below.", root);
  }
}
function evidence() {
  const w = state.data.world, c = state.data.country;
  $("status").textContent = `World: ${w.state}${w.source_status ? " ("+w.source_status+")" : ""}. Country: ${c.observation_complete ? "two-hour collection complete" : "interim capture; two-hour collection NOT complete"}. Region: ${state.data.region.state}. Story: ${state.data.story.state}.`;
  const root = $("sourceContent");
  el("p", `World target UTC import day: ${w.target_import_day || "unavailable"}. Publication window: unknown, not interchangeable with import day. World built from author capture ${w.captured_at || "unavailable"}.`, root);
  el("p", `Recommended baseline: ${w.recommended_baseline || "awaiting author's verdict"}. Unit: ${w.units || "awaiting author metrics"}. Source countries are unknown for world activity; event geography is not publisher location.`, root);
  el("p", `Latest country capture: ${c.captured_at || "unavailable"}. Observation complete: ${c.observation_complete}. Homepage DOM modules, not RSS order or proof of visual editorial priority. Publication times are unknown where unobserved. This public snapshot links to sources instead of reproducing headlines and translations.`, root);
  ["world","country","region","story","index"].forEach(d => {
    const a = el("a", d+" contract", el("p",null,root));
    a.href = "../contract/"+d+".json";
  });
  el("p", "All dependencies are local snapshots; no article bodies, images, tiles, accounts or broadcaster players are loaded.", root);
  for (const depth of ["region","story"]) {
    const value = state.data[depth], wrap = el("section", null, $("depths"));
    el("h2", depth === "story" ? "Story: Brazil runoff" : "Region: country connections", wrap);
    el("p", `${value.state}. ${value.reason || ""}`, wrap);
    if (depth === "region") {
      el("p", "Observed country co-mentions are not automatically diplomatic, trade or conflict relations. No geographic relationship lines are drawn in this country-globe proof.", wrap);
      (value.edges || []).forEach(edge => {
        el("h3", `${edge.from_name} / ${edge.to_name}: ${edge.doc_count} document URLs`, wrap);
        el("p", `${edge.type}. ${edge.type_basis}`, wrap, "meta");
        (edge.evidence || []).forEach(e => link(el("p",null,wrap,"meta"),e.title || e.source_host,e.url));
      });
    }
    if (depth === "story") (value.snapshots || []).forEach(s => {
      el("h3", `${s.local_date} · cutoff ${s.cutoff_at}`, wrap);
      for (const key of ["what_new","where_changed","known","uncertain","next_signal"]) {
        el("h4", key.replaceAll("_"," "), wrap);
        for (const claim of s[key]) el("p", claim.text + " ["+claim.source_ids.join(", ")+"]", wrap);
      }
      for (const source of s.sources) {
        const p = el("p",null,wrap,"meta");
        link(p, `${source.source_id}: ${source.original_title || "Original source"}`, source.original_url);
        el("span", ` · publication ${source.published_at || "unknown"} · capture ${source.captured_at || "unknown"} · source country ${source.source_country || "unknown"}`, p);
      }
    });
  }
}
async function load(url) {
  const response = await fetch(url, {cache:"no-store"});
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}
async function main() {
  const [geo, world, country, region, story, index] = await Promise.all([
    load("vendor/countries.geojson"), ...["world","country","region","story","index"].map(n => load("../contract/"+n+".json"))
  ]);
  state.data = {world,country,region,story,index};
  state.features = geo.features;
  state.features.forEach(f => {
    const p = document.createElementNS(NS,"path"); p.setAttribute("class","country");
    p.dataset.iso = key(f);
    const title = document.createElementNS(NS,"title"); title.textContent = f.properties.ADMIN; p.append(title);
    p.addEventListener("click", () => select(key(f),false));
    $("land").append(p); state.paths.push(p);
    const fog = document.createElementNS(NS,"path"); $("fog").append(fog); state.fog.push(fog);
  });
  [...state.features].sort((a,b) => a.properties.ADMIN.localeCompare(b.properties.ADMIN)).forEach(f => {
    const option = el("option",f.properties.ADMIN,$("country")); option.value = key(f);
  });
  $("country").addEventListener("change",e => select(e.target.value));
  ["stream","baseline"].forEach(id => $(id).addEventListener("change",draw));
  $("west").addEventListener("click",() => {state.rotation+=35;draw();});
  $("east").addEventListener("click",() => {state.rotation-=35;draw();});
  if (world.recommended_baseline) $("baseline").value = world.recommended_baseline;
  evidence(); draw();
}
main().catch(error => {$("status").textContent = "Evidence loading failed: "+error.message+". Serve the repository root over localhost so the proof can reach the bundled snapshots.";});
