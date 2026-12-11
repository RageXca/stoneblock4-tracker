"use strict";

// Chicken dataset lives in chicken_data.js (loaded first) — do not duplicate it here.

// ── State ─────────────────────────────────────────────────────────────────────
let filters = { search: "", tier: "all", type: "all" };
const expandedNames = new Set();

// ── DOM refs ──────────────────────────────────────────────────────────────────
const treeList  = document.getElementById("tree-list");
const summaryEl = document.getElementById("tree-summary");

// ── Init ──────────────────────────────────────────────────────────────────────
render();

// ── Events ────────────────────────────────────────────────────────────────────
document.getElementById("tree-search").addEventListener("input", e => {
  filters.search = e.target.value;
  render();
});

document.addEventListener("click", e => {
  // Filter buttons
  const filterBtn = e.target.closest("[data-filter]");
  if (filterBtn && !filterBtn.dataset.action) {
    const colonIdx = filterBtn.dataset.filter.indexOf(":");
    const key = filterBtn.dataset.filter.slice(0, colonIdx);
    const val = filterBtn.dataset.filter.slice(colonIdx + 1);
    filters[key] = val;
    document.querySelectorAll(`[data-filter^="${key}:"]`)
      .forEach(b => b.classList.toggle("active", b === filterBtn));
    render();
    return;
  }

  // Expand-all / Collapse-all
  if (e.target.closest("[data-action='toggle-all']")) {
    const breedItems = getFiltered().filter(c => c.type === "breed");
    if (expandedNames.size > 0) expandedNames.clear();
    else breedItems.forEach(c => expandedNames.add(c.name));
    render();
    return;
  }

  // Expand/collapse individual breed chicken
  const nameBtn = e.target.closest("[data-chicken]");
  if (nameBtn) {
    const name = nameBtn.dataset.chicken;
    if (expandedNames.has(name)) expandedNames.delete(name);
    else expandedNames.add(name);
    render();
    return;
  }
});

// ── Render ────────────────────────────────────────────────────────────────────
function render() {
  const filtered = getFiltered();
  const grouped  = groupByTier(filtered);
  const tiers    = Object.keys(grouped).map(Number).sort((a, b) => a - b);

  treeList.innerHTML = "";

  if (filtered.length === 0) {
    treeList.innerHTML = '<div class="tree-empty">No chickens match the current filters.</div>';
    updateSummary(filtered);
    updateToggleBtn();
    return;
  }

  for (const tier of tiers) {
    const chickens   = grouped[tier];
    const breedCount = chickens.filter(c => c.type === "breed").length;
    const craftCount = chickens.length - breedCount;

    let typeSuffix = "";
    if (breedCount > 0 && craftCount > 0) typeSuffix = ` · ${breedCount} breed, ${craftCount} craft`;
    else if (breedCount > 0)              typeSuffix = ` · breed`;
    else                                   typeSuffix = ` · craft only`;

    const hdr = document.createElement("div");
    hdr.className = "tree-tier-header";
    hdr.innerHTML = `<span class="tier-badge" data-tier="${tier}">T${tier}</span>`
      + `<span class="tree-tier-label"> Tier ${tier} — ${chickens.length} chicken${chickens.length !== 1 ? "s" : ""}${typeSuffix}</span>`;
    treeList.appendChild(hdr);

    // Breed chickens first within tier, then craft
    const breeds = chickens.filter(c => c.type === "breed");
    const crafts = chickens.filter(c => c.type === "craft");
    for (const c of [...breeds, ...crafts]) {
      treeList.appendChild(c.type === "breed" ? createBreedItem(c) : createCraftItem(c));
    }
  }

  updateSummary(filtered);
  updateToggleBtn();
}

// ── Item builders ─────────────────────────────────────────────────────────────
function createBreedItem(chicken) {
  const isExpanded = expandedNames.has(chicken.name);
  const div = document.createElement("div");
  div.className = "tree-root-item" + (isExpanded ? " expanded" : "");

  const previewHtml = !isExpanded
    ? `<span class="tree-preview">${esc(chicken.left)} <span class="tree-plus">+</span> ${esc(chicken.right)}</span>`
    : "";

  div.innerHTML = `
    <div class="tree-root-header">
      <button class="name-btn" data-chicken="${esc(chicken.name)}">
        <span class="expand-arrow">${isExpanded ? "▼" : "▶"}</span>${esc(chicken.name)}
      </button>
      <span class="tier-badge" data-tier="${chicken.tier}">T${chicken.tier}</span>
      <span class="tree-seed-info">🌱 Seed ${chicken.seed}</span>
      ${previewHtml}
    </div>
    ${isExpanded ? `<div class="tree-view">${buildRootTreeHTML(chicken)}</div>` : ""}`;

  return div;
}

function createCraftItem(chicken) {
  const div = document.createElement("div");
  div.className = "tree-root-item tree-craft-item";
  div.innerHTML = `
    <div class="tree-root-header">
      <span class="craft-indicator">⚒</span>
      <span class="tree-craft-name">${esc(chicken.name)}</span>
      <span class="tier-badge" data-tier="${chicken.tier}">T${chicken.tier}</span>
      <span class="tree-craft-notes">${esc(chicken.notes)}</span>
    </div>`;
  return div;
}

// ── Visual tree builders ──────────────────────────────────────────────────────
function buildRootTreeHTML(chicken) {
  return buildTreeHTML(chicken.name, new Set(), true);
}

function buildTreeHTML(name, visited, isRoot = false) {
  const chicken = CHICKEN_LOOKUP.get(name);

  if (!chicken) {
    return `<div class="vtree-node vtree-unknown vtree-leaf">
      <div class="vtree-box"><span class="vtree-icon">❓</span><span class="vtree-name">${esc(name)}</span></div>
    </div>`;
  }

  if (visited.has(name)) {
    return `<div class="vtree-node vtree-circular vtree-leaf">
      <div class="vtree-box">
        <span class="vtree-icon">↩</span>
        <span class="tier-badge" data-tier="${chicken.tier}">T${chicken.tier}</span>
        <span class="vtree-name">${esc(name)}</span>
        <span class="vtree-tag">circular</span>
      </div>
    </div>`;
  }

  if (chicken.type === "craft") {
    return `<div class="vtree-node vtree-craft vtree-leaf">
      <div class="vtree-box">
        <span class="vtree-icon">⚒</span>
        <span class="tier-badge" data-tier="${chicken.tier}">T${chicken.tier}</span>
        <span class="vtree-name">${esc(name)}</span>
        <span class="vtree-tag">Craft</span>
      </div>
    </div>`;
  }

  // Breed node — recurse into parents
  const newVisited = new Set(visited);
  newVisited.add(name);
  const leftHTML  = buildTreeHTML(chicken.left,  new Set(newVisited));
  const rightHTML = buildTreeHTML(chicken.right, new Set(newVisited));
  const rootCls   = isRoot ? " vtree-root" : "";

  return `<div class="vtree-node vtree-breed${rootCls}">
    <div class="vtree-box">
      <span class="tier-badge" data-tier="${chicken.tier}">T${chicken.tier}</span>
      <span class="vtree-name">${esc(name)}</span>
      <span class="vtree-seed">🌱 Seed ${chicken.seed}</span>
    </div>
    <div class="vtree-line-down"></div>
    <div class="vtree-connector">
      <div class="vtree-child-wrap">${leftHTML}</div>
      <div class="vtree-child-wrap">${rightHTML}</div>
    </div>
  </div>`;
}

// ── Filters & summary ─────────────────────────────────────────────────────────
function getFiltered() {
  const q = filters.search.trim().toLowerCase();
  return CHICKEN_DATA.filter(c => {
    if (filters.tier !== "all" && c.tier !== Number(filters.tier)) return false;
    if (filters.type !== "all" && c.type !== filters.type)         return false;
    if (q && !c.name.toLowerCase().includes(q))                    return false;
    return true;
  });
}

function updateSummary(filtered) {
  const total      = CHICKEN_DATA.length;
  const breedTotal = CHICKEN_DATA.filter(c => c.type === "breed").length;
  const craftTotal = total - breedTotal;
  const showing    = filtered.length;
  summaryEl.textContent =
    `${total} chickens · ${breedTotal} breed · ${craftTotal} craft`
    + (showing < total ? ` · showing ${showing}` : "");
}

function updateToggleBtn() {
  const btn = document.getElementById("expand-all-btn");
  if (!btn) return;
  const breedItems = getFiltered().filter(c => c.type === "breed");
  const allExpanded = breedItems.length > 0 && breedItems.every(c => expandedNames.has(c.name));
  btn.textContent = allExpanded ? "⊟ Collapse All" : "▶ Expand All";
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function groupByTier(arr) {
  return arr.reduce((acc, c) => { (acc[c.tier] ??= []).push(c); return acc; }, {});
}
