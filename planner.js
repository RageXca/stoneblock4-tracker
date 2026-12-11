// planner.js — Stoneblock 4 chicken breeding planner.
// Rows are user-defined plans: a target chicken, its tier(s), and the recipe
// (left + seed + right) or craft note needed to make it.
//
// State shape (one entry per row):
//   { id, name, tiers: [bool×9], craftRecipe, breed,
//     recipeLeftChicken, seedTiers: [bool×9], recipeRightChicken, notes }
// `tiers` and `seedTiers` are 9-slot arrays indexed 0..8 → tier 1..9.

"use strict";

const PLANNER_KEY = "sb4-planner";
const TIERS = 9;

// ── State ─────────────────────────────────────────────────────────────────────
let plannerRows = [];
let rowSeq = 0;
const expandedRows = new Set();
// Ids already taken by loaded rows, so a new row can never collide with one.
const usedRowIds = new Set();

// Next unused row id ("r1", "r2", …).
function nextRowId() {
  let id;
  do { id = `r${++rowSeq}`; } while (usedRowIds.has(id));
  usedRowIds.add(id);
  return id;
}

// If a stored id looks like "r<N>", keep rowSeq ahead of N.
function bumpSeqPast(id) {
  const m = /^r(\d+)$/.exec(id);
  if (m) {
    const n = Number(m[1]);
    if (n > rowSeq) rowSeq = n;
  }
}

// ── DOM refs ──────────────────────────────────────────────────────────────────
const plannerBody    = document.getElementById("planner-body");
const rowTemplate    = document.getElementById("row-template");
const saveStatuses   = document.querySelectorAll("[data-save-status]");
const plannerSummary = document.getElementById("planner-summary");
const importInput    = document.getElementById("import-input");
const nameOptions    = document.getElementById("chicken-name-options");

// ── Persistence ──────────────────────────────────────────────────────────────
function loadRows() {
  try {
    const raw = localStorage.getItem(PLANNER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // persistRows writes {schemaVersion, savedAt, rows:[...]} — accept that
    // wrapper as well as a bare array.
    const rows = Array.isArray(parsed) ? parsed : parsed.rows;
    if (!Array.isArray(rows)) return [];
    return rows.filter(r => r && typeof r === "object").map(r => normalizeRow(r));
  } catch (e) {
    setStatus(`Load failed: ${e.message}`, true);
    return [];
  }
}

function normalizeRow(r) {
  const tiers     = Array.isArray(r.tiers)     ? r.tiers.slice(0, TIERS)     : [];
  const seedTiers = Array.isArray(r.seedTiers) ? r.seedTiers.slice(0, TIERS) : [];
  while (tiers.length < TIERS) tiers.push(false);
  while (seedTiers.length < TIERS) seedTiers.push(false);
  // Keep the stored id, but make sure it is unique and that rowSeq always
  // advances past it — otherwise a row added after a reload can reuse an
  // existing id and edits would land on the wrong row.
  let id = typeof r.id === "string" && r.id ? r.id : "";
  if (!id || usedRowIds.has(id)) id = nextRowId();
  else bumpSeqPast(id);
  usedRowIds.add(id);
  return {
    id:                 id,
    name:               typeof r.name === "string" ? r.name : "",
    tiers:              tiers.map(Boolean),
    craftRecipe:        Boolean(r.craftRecipe),
    breed:              Boolean(r.breed),
    recipeLeftChicken:  typeof r.recipeLeftChicken === "string" ? r.recipeLeftChicken : "",
    seedTiers:          seedTiers.map(Boolean),
    recipeRightChicken: typeof r.recipeRightChicken === "string" ? r.recipeRightChicken : "",
    notes:              typeof r.notes === "string" ? r.notes : "",
  };
}

function persistRows(msg) {
  try {
    localStorage.setItem(PLANNER_KEY, JSON.stringify({
      schemaVersion: 1,
      savedAt: new Date().toISOString(),
      rows: plannerRows,
    }));
    setStatus(msg || "Saved");
  } catch (e) {
    setStatus(`Save failed: ${e.message}`, true);
  }
}

const autosave = debounce(() => persistRows("Autosaved"), 400);

// ── Row factory ──────────────────────────────────────────────────────────────
function makeRow(name) {
  return {
    id:                 nextRowId(),
    name:               name || "",
    tiers:              new Array(TIERS).fill(false),
    craftRecipe:        false,
    breed:              false,
    recipeLeftChicken:  "",
    seedTiers:          new Array(TIERS).fill(false),
    recipeRightChicken: "",
    notes:              "",
  };
}

// ── Rendering ────────────────────────────────────────────────────────────────
function render() {
  plannerBody.innerHTML = "";
  if (plannerRows.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 7;
    td.textContent = "No plans yet — press “＋ Add Row” to start.";
    tr.appendChild(td);
    plannerBody.appendChild(tr);
    updateSummary();
    return;
  }
  for (const row of plannerRows) plannerBody.appendChild(buildRow(row));
  updateSummary();
}

function buildRow(row) {
  const frag = rowTemplate.content.cloneNode(true);
  const tr = frag.querySelector("tr");
  tr.dataset.rowId = row.id;
  if (expandedRows.has(row.id)) tr.classList.add("expanded");

  tr.querySelector('[data-field="name"]').value = row.name;

  tr.querySelectorAll('[data-array="tiers"]').forEach(cb => {
    cb.checked = !!row.tiers[Number(cb.dataset.index)];
  });
  syncStripLabels(tr, "tiers");

  tr.querySelectorAll('[data-field="craftRecipe"]').forEach(cb => { cb.checked = row.craftRecipe; });
  tr.querySelectorAll('[data-field="breed"]').forEach(cb => { cb.checked = row.breed; });

  tr.querySelector('[data-field="recipeLeftChicken"]').value  = row.recipeLeftChicken;
  tr.querySelector('[data-field="recipeRightChicken"]').value = row.recipeRightChicken;
  tr.querySelector('[data-field="notes"]').value              = row.notes;

  tr.querySelectorAll('[data-array="seedTiers"]').forEach(cb => {
    cb.checked = !!row.seedTiers[Number(cb.dataset.index)];
  });
  syncStripLabels(tr, "seedTiers");

  renderPreview(tr, row);
  return frag;
}

// Compact recipe summary shown in the collapsed row.
function renderPreview(tr, row) {
  const cell = tr.querySelector(".recipe-placeholder");
  if (!cell) return;
  const seed = row.seedTiers.findIndex(Boolean);
  const parts = [];
  if (row.breed) {
    parts.push(`<span class="rp-chip">${esc(row.recipeLeftChicken || "?")}</span>`);
    parts.push(`<span class="rp-chip rp-seed">🌱 Seed ${seed >= 0 ? seed + 1 : "?"}</span>`);
    parts.push(`<span class="rp-chip">${esc(row.recipeRightChicken || "?")}</span>`);
  } else if (row.craftRecipe) {
    parts.push(`<span class="rp-chip">⚒ Craft</span>`);
    if (row.notes) parts.push(`<span class="rp-empty">${esc(row.notes)}</span>`);
  } else {
    parts.push(`<span class="rp-empty">—</span>`);
  }
  cell.innerHTML = `<div class="recipe-preview">${parts.join("")}</div>`;
}

// `label.on` mirrors the checked state so the strip highlights without :has().
function syncStripLabels(tr, array) {
  tr.querySelectorAll(`[data-array="${array}"]`).forEach(cb => {
    const label = cb.closest("label");
    if (label) label.classList.toggle("on", cb.checked);
  });
}

function updateSummary() {
  if (!plannerSummary) return;
  const total = plannerRows.length;
  if (total === 0) {
    plannerSummary.textContent = "0 plans";
    return;
  }
  const breed = plannerRows.filter(r => r.breed).length;
  const craft = plannerRows.filter(r => r.craftRecipe).length;
  plannerSummary.textContent = `${total} plan${total === 1 ? "" : "s"} · ${breed} breed · ${craft} craft`;
}

// ── Row state mutation ───────────────────────────────────────────────────────
function findRow(rowId) {
  return plannerRows.find(r => r.id === rowId) || null;
}

function syncDuplicateCheckboxes(tr, field, checked) {
  tr.querySelectorAll(`[data-field="${field}"]`).forEach(cb => { cb.checked = checked; });
}

// ── Autofill from the shared chicken dataset ─────────────────────────────────
// When the plan's name matches a known chicken, take its real tier and recipe.
function autofillFromDataset(row) {
  const known = CHICKEN_LOOKUP.get(row.name.trim());
  if (!known) return false;

  row.tiers = new Array(TIERS).fill(false);
  row.tiers[known.tier - 1] = true;

  if (known.type === "craft") {
    row.craftRecipe = true;
    row.breed = false;
    row.recipeLeftChicken = "";
    row.recipeRightChicken = "";
    row.seedTiers = new Array(TIERS).fill(false);
  } else {
    row.craftRecipe = false;
    row.breed = true;
    row.recipeLeftChicken = known.left;
    row.recipeRightChicken = known.right;
    row.seedTiers = new Array(TIERS).fill(false);
    if (known.seed > 0) row.seedTiers[known.seed - 1] = true;
  }
  row.notes = known.notes || "";
  return true;
}

// Suggest a dataset chicken when the user types a name that doesn't match yet.
function suggestionFor(name) {
  const q = name.trim().toLowerCase();
  if (!q) return null;
  if (CHICKEN_LOOKUP.has(name.trim())) return null;
  const hit = CHICKEN_DATA.find(c => c.name.toLowerCase().startsWith(q));
  return hit ? hit.name : null;
}

// ── Events ───────────────────────────────────────────────────────────────────
plannerBody.addEventListener("input", (e) => {
  const tr = e.target.closest("tr[data-row-id]");
  if (!tr) return;
  const row = findRow(tr.dataset.rowId);
  if (!row) return;

  const field = e.target.dataset.field;
  const array = e.target.dataset.array;

  if (field === "name") {
    row.name = e.target.value;
    const hint = tr.querySelector(".name-hint");
    if (hint) {
      const s = suggestionFor(row.name);
      hint.textContent = s ? `💡 ${s}?` : "";
      hint.dataset.suggestion = s || "";
    }
  } else if (field === "recipeLeftChicken") {
    row.recipeLeftChicken = e.target.value;
  } else if (field === "recipeRightChicken") {
    row.recipeRightChicken = e.target.value;
  } else if (field === "notes") {
    row.notes = e.target.value;
  } else if (array === "tiers" && e.target.type === "checkbox") {
    row.tiers[Number(e.target.dataset.index)] = e.target.checked;
    syncStripLabels(tr, "tiers");
  } else if (array === "seedTiers" && e.target.type === "checkbox") {
    row.seedTiers[Number(e.target.dataset.index)] = e.target.checked;
    syncStripLabels(tr, "seedTiers");
  } else {
    return;
  }
  renderPreview(tr, row);
  autosave();
});

plannerBody.addEventListener("change", (e) => {
  const tr = e.target.closest("tr[data-row-id]");
  if (!tr) return;
  const row = findRow(tr.dataset.rowId);
  if (!row) return;

  const field = e.target.dataset.field;

  if (field === "craftRecipe") {
    row.craftRecipe = e.target.checked;
    if (row.craftRecipe) row.breed = false;
  } else if (field === "breed") {
    row.breed = e.target.checked;
    if (row.breed) row.craftRecipe = false;
  } else if (field === "name") {
    if (autofillFromDataset(row)) {
      render();
      persistRows("Filled recipe from tracker data");
      return;
    }
  } else if (e.target.dataset.array === "tiers" && e.target.type === "checkbox") {
    // Checkboxes fire `input` in most browsers, but handle `change` too so
    // a toggle always updates state and persists.
    row.tiers[Number(e.target.dataset.index)] = e.target.checked;
    syncStripLabels(tr, "tiers");
  } else if (e.target.dataset.array === "seedTiers" && e.target.type === "checkbox") {
    row.seedTiers[Number(e.target.dataset.index)] = e.target.checked;
    syncStripLabels(tr, "seedTiers");
  } else {
    return;
  }

  syncDuplicateCheckboxes(tr, "craftRecipe", row.craftRecipe);
  syncDuplicateCheckboxes(tr, "breed", row.breed);
  renderPreview(tr, row);
  autosave();
});

// Click delegation: expand/collapse, delete, accept suggestion
plannerBody.addEventListener("click", (e) => {
  const tr = e.target.closest("tr[data-row-id]");
  if (!tr) return;
  const row = findRow(tr.dataset.rowId);
  if (!row) return;

  const action = e.target.closest("[data-planner-action]");
  if (!action) return;
  const kind = action.dataset.plannerAction;

  if (kind === "toggle") {
    if (expandedRows.has(row.id)) expandedRows.delete(row.id);
    else expandedRows.add(row.id);
    tr.classList.toggle("expanded", expandedRows.has(row.id));
    return;
  }

  if (kind === "delete") {
    plannerRows = plannerRows.filter(r => r.id !== row.id);
    expandedRows.delete(row.id);
    render();
    persistRows("Row deleted");
    return;
  }

  if (kind === "use-suggestion") {
    const name = action.dataset.suggestion;
    if (!name) return;
    row.name = name;
    autofillFromDataset(row);
    render();
    persistRows(`Filled recipe for ${name}`);
  }
});

// ── Toolbar actions ──────────────────────────────────────────────────────────
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === "add-row") {
    plannerRows.push(makeRow());
    render();
    persistRows("Row added");
    const last = plannerBody.lastElementChild;
    if (last) {
      const input = last.querySelector('[data-field="name"]');
      if (input) input.focus();
    }
  }
  if (action === "save")     persistRows("Saved");
  if (action === "export")   exportData();
  if (action === "import")   importInput.click();
  if (action === "clear-save") clearSave();
});

importInput.addEventListener("change", async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const incoming = Array.isArray(parsed) ? parsed : parsed.rows;
    if (!Array.isArray(incoming)) throw new Error("No rows array in file");
    plannerRows = incoming.map(r => normalizeRow(r));
    expandedRows.clear();
    render();
    persistRows(`Imported ${plannerRows.length} plan${plannerRows.length === 1 ? "" : "s"}`);
  } catch (err) {
    setStatus(`Import failed: ${err.message}`, true);
  }
  e.target.value = "";
});

function exportData() {
  const blob = new Blob([JSON.stringify({
    schemaVersion: 1,
    savedAt: new Date().toISOString(),
    rows: plannerRows,
  }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sb4-planner.json";
  a.click();
  URL.revokeObjectURL(url);
  setStatus("Exported JSON");
}

function clearSave() {
  if (!confirm("Clear all planner plans? This cannot be undone.")) return;
  plannerRows = [];
  expandedRows.clear();
  render();
  try {
    localStorage.removeItem(PLANNER_KEY);
    setStatus("Cleared planner data");
  } catch (e) {
    setStatus(`Clear failed: ${e.message}`, true);
  }
}

// ── Utils ─────────────────────────────────────────────────────────────────────
function setStatus(msg, isError = false) {
  saveStatuses.forEach(el => {
    el.textContent = msg;
    el.classList.toggle("error", isError);
  });
}

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ── Init ─────────────────────────────────────────────────────────────────────
if (nameOptions) {
  nameOptions.innerHTML = CHICKEN_DATA
    .map(c => `<option value="${esc(c.name)}">T${c.tier} ${c.type === "craft" ? "Craft" : "Breed"}</option>`)
    .join("");
}

plannerRows = loadRows();
render();
setStatus("Autosave ready");
