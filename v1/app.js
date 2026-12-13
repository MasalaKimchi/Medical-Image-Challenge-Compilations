import * as Core from "../assets/challenge-core.js";

const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const norm = v => String(v).toLowerCase().replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
const titleCase = v => String(v).replace(/[-_]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const svg = (cls, body) => `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${body}</svg>`;

let today = Core.localTodayISO();
const challenges = Array.isArray(window.CHALLENGES) ? window.CHALLENGES : [];
const records = challenges.map(challenge => ({ challenge, state: Core.deriveChallengeState(challenge, today), action: Core.getNextAction(challenge, today) }));
const byId = new Map(records.map(r => [r.challenge.id, r]));

function refreshDay() {
  const currentDay = Core.localTodayISO();
  if (currentDay === today) return;
  today = currentDay;
  for (const r of records) { r.state = Core.deriveChallengeState(r.challenge, today); r.action = Core.getNextAction(r.challenge, today); }
  updateCoverage();
}

let storage = null;
try { storage = window.localStorage; } catch {}
const loaded = Core.loadShortlist([...byId.keys()], storage);
let shortlist = loaded.ids;
let persistent = Boolean(storage) && loaded.persistent;

function httpsURL(v) {
  try { const u = new URL(v); return u.protocol === "https:" && !u.username && !u.password ? u.href : null; }
  catch { return null; }
}
const officialURL = c => [c.sources?.find(s => s.type === "official")?.url, c.url, ...(c.sources || []).map(s => s.url)].map(httpsURL).find(Boolean);

function options(field, prop, format) {
  const values = new Map();
  for (const c of challenges) for (const v of c[prop] || []) if (!values.has(norm(v))) values.set(norm(v), format(v));
  field.innerHTML = `<option value="">All ${prop === "taskType" ? "tasks" : "modalities"}</option>` +
    [...values].sort((a, b) => a[1].localeCompare(b[1])).map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
  return new Set(values.keys());
}
const tasks = options($("taskFilter"), "taskType", titleCase);
const modalities = options($("modalityFilter"), "modality", v => String(v).replace(/[-_]/g, " "));

let state;
function readURL() {
  const p = new URLSearchParams(location.search);
  state = {
    view: ["browse", "schedule", "saved"].includes(p.get("view")) ? p.get("view") : "browse",
    scope: ["join", "upcoming", "all"].includes(p.get("scope")) ? p.get("scope") : "join",
    search: (p.get("search") || "").slice(0, 200),
    task: tasks.has(p.get("task")) ? p.get("task") : "",
    modality: modalities.has(p.get("modality")) ? p.get("modality") : ""
  };
}
function syncURL(push = false) {
  const p = new URLSearchParams();
  if (state.view !== "browse") p.set("view", state.view);
  if (state.scope !== "join") p.set("scope", state.scope);
  for (const k of ["search", "task", "modality"]) if (state[k]) p.set(k, state[k]);
  const url = location.pathname + (p.size ? `?${p}` : "") + location.hash;
  if (url !== location.pathname + location.search + location.hash) history[push ? "pushState" : "replaceState"](null, "", url);
}

const ICONS = [
  [/\bmr/, "mod-mri", '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 4v2m0 12v2M4 12h2m12 0h2"/>'],
  [/ct|pet/, "mod-ct", '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="4.5"/>'],
  [/histopath|microscop|cytolog/, "mod-histo", '<circle cx="10" cy="10" r="5"/><circle cx="10" cy="10" r="1.5" fill="currentColor"/><path d="m14 14 6 6"/>'],
  [/ultrasound|echo/, "mod-us", '<path d="M5 17a9 9 0 0 1 14 0M8 14a5 5 0 0 1 8 0"/><circle cx="12" cy="18" r="1.5" fill="currentColor"/>'],
  [/endoscop|video|surgical/, "mod-endo", '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>'],
  [/x ray|xray|mammog/, "mod-xray", '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M12 8v8M9 12h6"/>']
];
function modalityIcon(mods = []) {
  const m = norm((mods || []).join(" "));
  const hit = ICONS.find(([re]) => re.test(m));
  return hit ? svg(hit[1], hit[2]) : svg("", '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12h8M12 8v8"/>');
}

const eligibility = r => r.state.canJoinNow ? "Accepting new teams" : (r.state.status === "open" || r.state.status === "live") ? "Registered teams only" : r.state.status === "upcoming" ? "Upcoming" : "Closed";
const dateLabel = r => r.action.kind === "opens" ? "Opens" : r.action.phase?.type === "leaderboard" ? "Benchmark window ends" : ["registration", "application"].includes(r.action.phase?.type) ? "Join by" : "Submissions due";
const dateText = r => r.action.dateISO ? Core.formatDate(r.action.dateISO, { year: r.action.dateISO.slice(0, 4) !== today.slice(0, 4) }) : r.state.status === "closed" ? "Completed" : r.state.status === "live" ? "No fixed deadline" : r.action.kind === "postponed" ? "Postponed" : "Date to be confirmed";
const actionNote = r => r.action.dateISO ? `${dateLabel(r)}${r.action.estimated ? " · estimated" : ""}` : r.state.status === "live" ? "Rolling benchmark" : r.action.label;
function urgencyPill(r) {
  if (!r.action.dateISO || r.state.status === "closed") return "";
  const days = Core.daysBetween(today, r.action.dateISO);
  if (days < 0 || days > 45) return "";
  const label = days === 0 ? "Today" : r.action.kind === "opens" ? `Opens in ${days}d` : `${days}d left`;
  return `<span class="urgency-pill${days <= 7 && r.action.kind !== "opens" ? " soon" : ""}">${esc(label)}</span>`;
}

function rowMarkup(r, i = 0) {
  const { challenge: c, state: d } = r, saved = shortlist.includes(c.id), stale = Core.getFreshness(c, today).key !== "fresh";
  const tags = [...(c.taskType || []).map(titleCase), ...(c.modality || [])];
  const badge = d.status === "live" ? '<span class="tag">Rolling benchmark</span>' : d.currentPhases.some(p => p.type === "leaderboard") ? '<span class="tag">Post-challenge benchmark</span>' : "";
  return `<article class="challenge-row challenge-card" style="--card-i:${Math.min(i, 9)}" data-id="${esc(c.id)}" data-status="${d.status}" data-joinable="${d.canJoinNow}">
    <div class="row-main"><div class="row-meta"><span class="status-label ${d.status}">${esc(eligibility(r))}</span>${badge}${stale ? '<span class="tag">Source review due</span>' : ""}</div>
      <h2><button class="row-title" type="button" data-detail="${esc(c.id)}" aria-haspopup="dialog">${esc(c.name)}<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button></h2>
      <div class="venue-line">${modalityIcon(c.modality)}<p class="card-venue">${esc(c.venueFamily || "Standalone")}</p></div>
      <div class="card-tags">${tags.map(v => `<span class="tag">${esc(v)}</span>`).join("")}</div>
      <p class="row-description">${esc(c.overview || c.name)}</p>
      <dl class="card-facts">${fact("Data access", titleCase(c.dataAvailable || "Unknown"))}${fact("Checked", c.lastVerifiedISO ? Core.formatDate(c.lastVerifiedISO, { year: false }) : "Not verified")}</dl>
      <button class="card-details-button" type="button" data-detail="${esc(c.id)}" aria-haspopup="dialog">View details <span aria-hidden="true">→</span></button>
      ${d.status === "upcoming" ? '<p class="date-note">Entry is not confirmed open. Check the official schedule.</p>' : ""}
    </div><div class="row-side"><div><p class="date-note">${esc(actionNote(r))}</p><p class="deadline">${esc(dateText(r))}</p>${urgencyPill(r)}</div>
      <button class="save-button" type="button" data-save="${esc(c.id)}" aria-pressed="${saved}" aria-label="${esc(saved ? `Remove ${c.shortName || c.name} from saved` : `Save ${c.shortName || c.name}`)}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><span class="save-label">${saved ? "Saved" : "Save"}</span></button>
    </div></article>`;
}

function filteredRecords() {
  const q = norm(state.search);
  return records.filter(r => {
    const { challenge: c, state: d } = r;
    if (state.view === "saved") { if (!shortlist.includes(c.id)) return false; }
    else if (state.scope === "join" ? !d.canJoinNow : state.scope === "upcoming" && d.status !== "upcoming") return false;
    if (state.task && !(c.taskType || []).some(v => norm(v) === state.task)) return false;
    if (state.modality && !(c.modality || []).some(v => norm(v) === state.modality)) return false;
    if (state.view === "schedule" && (d.status === "closed" || r.action.dateISO && Core.daysBetween(today, r.action.dateISO) < 0)) return false;
    return !q || norm([c.name, c.shortName, c.overview, c.anatomy, c.venue, c.venueFamily, ...(c.taskType || []), ...(c.modality || [])].join(" ")).includes(q);
  }).sort((a, b) => Number(a.state.status === "closed") - Number(b.state.status === "closed") || (Core.isoDayNumber(a.action.dateISO) ?? Infinity) - (Core.isoDayNumber(b.action.dateISO) ?? Infinity) || a.challenge.name.localeCompare(b.challenge.name));
}

function calendarText() {
  refreshDay();
  return Core.createCalendarText(shortlist.map(id => byId.get(id)?.challenge).filter(Boolean).map(c => ({ ...c, phases: (c.phases || []).filter(p => p.endISO && Core.daysBetween(today, p.endISO) >= 0) })));
}

const topModalities = (() => {
  const map = new Map();
  for (const c of challenges) for (const mod of c.modality || []) {
    const k = norm(mod), cur = map.get(k) || { k, label: String(mod).replace(/[-_]/g, " "), count: 0 };
    cur.count += 1; map.set(k, cur);
  }
  return [...map.values()].sort((a, b) => b.count - a.count).slice(0, 6);
})();

let statsAnimated = false, countUpRaf = 0;
function animateStatValues() {
  if (prefersReducedMotion()) return;
  cancelAnimationFrame(countUpRaf);
  const nodes = [...$("snapshotStrip").querySelectorAll(".stat-value")], targets = nodes.map(n => Number(n.dataset.target || 0));
  let start = null;
  const tick = now => {
    if (start === null) start = now;
    const t = Math.min(1, Math.max(0, (now - start) / 420)), eased = 1 - Math.pow(1 - t, 3);
    nodes.forEach((n, i) => { n.textContent = String(Math.round(targets[i] * eased)); });
    if (t < 1) countUpRaf = requestAnimationFrame(tick);
  };
  countUpRaf = requestAnimationFrame(tick);
}

function updateScopeIndicator() {
  const nav = $("scopeNav"), active = !nav.hidden && nav.querySelector('[aria-pressed="true"]');
  if (!active || !active.offsetWidth) { nav.classList.remove("has-indicator"); return; }
  nav.style.setProperty("--ind-x", `${active.offsetLeft}px`);
  nav.style.setProperty("--ind-w", `${active.offsetWidth}px`);
  nav.classList.add("has-indicator");
}

function renderSnapshot() {
  const stats = [
    ["join", records.filter(r => r.state.canJoinNow).length, "Accepting new teams", true, '<circle cx="12" cy="12" r="8"/><path d="m9 12 2 2 4-4"/>'],
    ["join", records.filter(r => r.state.status === "live").length, "Rolling benchmarks", true, '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>'],
    ["upcoming", records.filter(r => r.state.status === "upcoming").length, "Upcoming launches", false, '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16"/>'],
    ["all", records.length, "Total tracked", false, '<path d="M4 6h16M4 12h16M4 18h10"/>']
  ];
  $("snapshotStrip").innerHTML = stats.map(([scope, val, label, join, path]) =>
    `<button type="button" class="stat-pill" data-stat-scope="${scope}" aria-current="${state.view === "browse" && state.scope === scope}"><span class="stat-icon${join ? " join" : ""}">${svg("", path)}</span><span><span class="stat-value" data-target="${val}">${val}</span><span class="stat-label">${esc(label)}</span></span></button>`
  ).join("");
  if (!statsAnimated) { statsAnimated = true; animateStatValues(); }
  $("modalityChips").innerHTML = topModalities.map(m =>
    `<button type="button" class="modality-chip" data-chip-modality="${esc(m.k)}" aria-pressed="${state.modality === m.k}">${modalityIcon([m.label])}<span>${esc(m.label)}</span><span class="chip-count">${m.count}</span></button>`
  ).join("");
}

function render({ animateCards = false } = {}) {
  refreshDay();
  renderSnapshot();
  $("search").value = state.search;
  $("taskFilter").value = state.task;
  $("modalityFilter").value = state.modality;
  $("scopeNav").hidden = state.view === "saved";
  document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
  document.querySelectorAll("[data-scope]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.scope === state.scope)));
  updateScopeIndicator();
  $("savedLabel").textContent = String(shortlist.length);
  $("savedTools").hidden = state.view !== "saved";
  $("compareSaved").disabled = shortlist.length < 2;
  $("exportSaved").hidden = !calendarText().includes("BEGIN:VEVENT");
  $("savedHint").textContent = `${persistent ? "Saved on this device" : "Saved for this visit; device storage is unavailable"} · up to 4 challenges.`;
  const fc = Number(Boolean(state.task)) + Number(Boolean(state.modality));
  if ($("filterCount")) $("filterCount").textContent = fc ? ` (${fc})` : "";
  $("resetFilters").hidden = !state.search && !state.task && !state.modality;
  const list = filteredRecords();
  $("resultCount").textContent = `${list.length} ${list.length === 1 ? "challenge" : "challenges"}${state.view === "saved" ? " saved" : state.scope === "join" ? " accepting new teams" : state.scope === "upcoming" ? " upcoming" : " in the directory"}`;
  $("emptyState").hidden = list.length > 0;
  const isSched = state.view === "schedule";
  $("results").className = `${isSched ? "schedule-list" : "challenge-grid"}${animateCards && !isSched && !prefersReducedMotion() ? " is-entering" : ""}`;
  if (isSched) {
    const groups = new Map();
    for (const r of list) { const g = r.action.dateISO || (r.state.status === "live" ? "rolling" : "tba"); (groups.get(g) || groups.set(g, []).get(g)).push(r); }
    $("results").innerHTML = [...groups].map(([g, items]) => `<section class="schedule-group"><h2 class="group-title">${esc(g === "rolling" ? "Rolling benchmarks" : g === "tba" ? "Dates to be confirmed" : Core.formatDate(g))}</h2>${items.map((x, i) => rowMarkup(x, i)).join("")}</section>`).join("");
  } else $("results").innerHTML = list.map((x, i) => rowMarkup(x, i)).join("");
}

let noticeTimer;
function notice(msg) { clearTimeout(noticeTimer); $("notice").textContent = msg; noticeTimer = setTimeout(() => { $("notice").textContent = ""; }, 5000); }
function saveChallenge(id) {
  if (!byId.has(id)) return;
  const existing = shortlist.includes(id);
  if (!existing && shortlist.length >= 4) { notice("You can save up to four challenges. Remove one in Saved to add another."); return; }
  shortlist = existing ? shortlist.filter(s => s !== id) : [...shortlist, id];
  persistent = Core.saveShortlist(shortlist, storage) && Boolean(storage);
  render();
  const btn = [...document.querySelectorAll("[data-save]")].find(b => b.dataset.save === id);
  if (btn && !existing && !prefersReducedMotion()) { btn.classList.add("just-saved"); setTimeout(() => btn.classList.remove("just-saved"), 360); }
  (btn || document.querySelector(`[data-view="${state.view}"]`))?.focus({ preventScroll: true });
  notice(existing ? "Removed from saved." : persistent ? "Saved on this device." : "Saved for this visit. Device storage is unavailable.");
}

const fact = (label, value) => `<dt>${esc(label)}</dt><dd>${esc(value || "Not verified")}</dd>`;
function detailFacts(r) {
  refreshDay();
  const c = r.challenge;
  return `<dl class="detail-grid">${fact("Entry", eligibility(r))}${fact("Next action", `${actionNote(r)} · ${dateText(r)}`)}${fact("Task", (c.taskType || []).map(titleCase).join(", "))}${fact("Modality", (c.modality || []).join(", "))}${fact("Data access", titleCase(c.dataAvailable || "Unknown"))}${fact("Dataset", c.numCases)}${fact("Dataset size", Number.isFinite(c.datasetSizeGB) ? `${c.datasetSizeGB} GB` : null)}${fact("Prize", c.prizes)}${fact("Source checked", Core.getFreshness(c, today).label)}</dl>`;
}
function openDialog(title, html) { $("dialogTitle").textContent = title; $("dialogBody").innerHTML = html; $("detailDialog").showModal(); }
function vramLevel(txt = "") {
  const nums = [...String(txt).matchAll(/\d+/g)].map(m => Number(m[0])), max = nums.length ? Math.max(...nums) : 16;
  return max <= 12 ? [1, "Light GPU"] : max <= 24 ? [2, "Single workstation GPU"] : max <= 48 ? [3, "High-VRAM GPU"] : [4, "Datacenter / multi-GPU"];
}
function showDetails(id) {
  const r = byId.get(id); if (!r) return;
  const c = r.challenge, official = officialURL(c), compute = Core.estimateCompute(c);
  const links = (c.sources || []).filter(s => httpsURL(s.url)), phases = (c.phases || []).filter(p => p.state !== "cancelled");
  const pd = (d, est) => d ? `${Core.formatDate(d)}${est ? " (estimated)" : ""}` : "TBA";
  const [bars, tier] = vramLevel(compute.vram);
  const meter = `<div class="vram-meter" aria-hidden="true"><div class="vram-bars">${[1, 2, 3, 4].map((n, i) => `<span class="vram-bar${n <= bars ? " filled" : ""}" style="--bar-i:${i}"></span>`).join("")}</div><span class="vram-tier-label">${esc(tier)}</span></div>`;
  openDialog(c.name, `<p>${esc(c.overview)}</p>${c.statusNote ? `<p class="detail-warning">${esc(c.statusNote)}</p>` : ""}${detailFacts(r)}
    <section class="detail-section"><h3>Schedule</h3><ol class="phase-timeline">${phases.map((p, i) => `<li class="phase-step" style="--step-i:${Math.min(i, 8)}" data-phase-state="${esc(p.state)}"><span class="phase-dot" aria-hidden="true"></span><div class="phase-head"><strong>${esc(p.label)}</strong><span class="phase-badge">${esc(titleCase(p.state))}</span></div><p class="phase-dates">${esc(pd(p.startISO, p.startEstimated))} → ${esc(p.rolling && !p.endISO ? "Rolling" : pd(p.endISO, p.endEstimated))}</p></li>`).join("")}</ol></section>
    <section class="detail-section"><h3>Compute estimate</h3>${meter}<p>${esc(compute.vram)} · ${esc(compute.confidence)} confidence. ${esc(compute.note)} Actual requirements depend on the model and preprocessing.</p></section>
    <section class="detail-section"><h3>Official sources</h3><ul class="source-list">${links.map(s => `<li><a href="${esc(httpsURL(s.url))}" target="_blank" rel="noopener noreferrer">${esc(s.label || "Official source")}</a>${s.lastCheckedISO ? ` · checked ${esc(Core.formatDate(s.lastCheckedISO))}` : ""}</li>`).join("")}</ul><p>Confirm eligibility and deadlines on the official page before entering.</p>${official ? `<a class="primary-link" href="${esc(official)}" target="_blank" rel="noopener noreferrer">Open official page <span aria-hidden="true">↗</span></a>` : "<p>An official HTTPS link is unavailable.</p>"}</section>`);
}

$("viewNav").addEventListener("click", e => { const b = e.target.closest("[data-view]"); if (b) { state.view = b.dataset.view; syncURL(true); render({ animateCards: true }); } });
$("scopeNav").addEventListener("click", e => { const b = e.target.closest("[data-scope]"); if (b) { state.scope = b.dataset.scope; syncURL(); render({ animateCards: true }); } });
$("snapshotStrip").addEventListener("click", e => { const b = e.target.closest("[data-stat-scope]"); if (b) { state.view = "browse"; state.scope = b.dataset.statScope; syncURL(true); render({ animateCards: true }); } });
$("modalityChips").addEventListener("click", e => { const b = e.target.closest("[data-chip-modality]"); if (b) { const m = b.dataset.chipModality; state.modality = state.modality === m ? "" : m; syncURL(); render({ animateCards: true }); } });
$("search").addEventListener("input", e => { state.search = e.target.value.slice(0, 200); syncURL(); render(); });
for (const [id, key] of [["taskFilter", "task"], ["modalityFilter", "modality"]]) $(id).addEventListener("change", e => { state[key] = e.target.value; syncURL(); render({ animateCards: true }); });
function reset() { Object.assign(state, { scope: "join", search: "", task: "", modality: "" }); syncURL(); render({ animateCards: true }); $("search").focus(); }
$("resetFilters").addEventListener("click", reset);
$("emptyReset").addEventListener("click", reset);
$("results").addEventListener("click", e => {
  const save = e.target.closest("[data-save]"), detail = e.target.closest("[data-detail]");
  if (save) saveChallenge(save.dataset.save); else if (detail) showDetails(detail.dataset.detail);
});
$("closeDialog").addEventListener("click", () => $("detailDialog").close());
$("compareSaved").addEventListener("click", () => {
  openDialog("Compare saved challenges", `<div class="compare-grid">${shortlist.map(id => byId.get(id)).filter(Boolean).map(r => `<section class="compare-item"><h3>${esc(r.challenge.shortName || r.challenge.name)}</h3>${r.challenge.statusNote ? `<p class="detail-warning">${esc(r.challenge.statusNote)}</p>` : ""}${detailFacts(r)}</section>`).join("")}</div>`);
});
$("exportSaved").addEventListener("click", () => {
  const contents = calendarText();
  if (!contents.includes("BEGIN:VEVENT")) { notice("No future verified exact deadlines are available to export."); return; }
  const url = URL.createObjectURL(new Blob([contents], { type: "text/calendar;charset=utf-8" })), a = document.createElement("a");
  a.href = url; a.download = "medical-image-challenge-deadlines.ics"; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  notice("Calendar download started. Estimated and unconfirmed deadlines are omitted.");
});

let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
try { const st = storage?.getItem("imagingPreviewTheme"); if (["light", "dark"].includes(st)) theme = st; } catch {}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
  $("themeButton").setAttribute("aria-label", label); $("themeButton").setAttribute("title", label);
}
$("themeButton").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; try { storage?.setItem("imagingPreviewTheme", theme); } catch {} applyTheme(); });
window.addEventListener("popstate", () => { readURL(); render(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && Core.localTodayISO() !== today) render(); });
window.addEventListener("storage", e => {
  if ((e.key !== "medicalChallengeShortlist:v1" && e.key !== null) || !persistent) return;
  const saved = Core.loadShortlist([...byId.keys()], storage);
  shortlist = saved.ids; persistent = Boolean(storage) && saved.persistent; render();
});

const introBox = document.querySelector(".intro"), heroVisual = $("heroVisual");
if (introBox && heroVisual) {
  introBox.addEventListener("pointermove", e => {
    if (prefersReducedMotion()) return;
    const r = introBox.getBoundingClientRect();
    heroVisual.style.setProperty("--mx", (((e.clientX - r.left) / Math.max(r.width, 1) - .5) * 2).toFixed(3));
    heroVisual.style.setProperty("--my", (((e.clientY - r.top) / Math.max(r.height, 1) - .5) * 2).toFixed(3));
  });
  introBox.addEventListener("pointerleave", () => { heroVisual.style.setProperty("--mx", "0"); heroVisual.style.setProperty("--my", "0"); });
}
window.addEventListener("resize", updateScopeIndicator);

function updateCoverage() {
  const fresh = challenges.filter(c => Core.getFreshness(c, today).key === "fresh").length;
  $("coverage").textContent = `${challenges.length} challenges · ${fresh} checked in the past 14 days`;
  $("sourceNote").textContent = `Status as of ${Core.formatDate(today)}. ${challenges.length - fresh} listings need source review. Always confirm dates with organizers.`;
}
updateCoverage();
readURL(); applyTheme(); render({ animateCards: true }); syncURL();
if (!challenges.length) notice("Challenge data could not be loaded. Reload the page to try again.");
