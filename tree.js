"use strict";

// ── Chicken data (all 94 chickens, T1–T9) ────────────────────────────────────
const CHICKEN_DATA = [
  // Tier 1 — crafted
  { name: "Chicken",     tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Egg" },
  { name: "Black",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Ink Chicken Egg" },
  { name: "Blue",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Blue Chicken Egg" },
  { name: "Brown",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Brown Chicken Egg" },
  { name: "Cyan",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Cyan Chicken Egg" },
  { name: "Gray",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Gray Chicken Egg" },
  { name: "Green",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Green Chicken Egg" },
  { name: "Light Blue",  tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Light Blue Chicken Egg" },
  { name: "Light Gray",  tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Light Gray Chicken Egg" },
  { name: "Lime",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Lime Chicken Egg" },
  { name: "Magenta",     tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Magenta Chicken Egg" },
  { name: "Orange",      tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Orange Chicken Egg" },
  { name: "Pink",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Pink Chicken Egg" },
  { name: "Purple",      tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Purple Chicken Egg" },
  { name: "Red",         tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Red Chicken Egg" },
  { name: "White",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: White Chicken Egg" },
  { name: "Yellow",      tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Yellow Chicken Egg" },
  // Tier 2
  { name: "Apple",        tier: 2, type: "breed", left: "Oak",          seed: 1, right: "Red",          notes: "" },
  { name: "Bone",         tier: 2, type: "breed", left: "Feather",      seed: 1, right: "White",        notes: "" },
  { name: "Clay",         tier: 2, type: "breed", left: "Water",        seed: 1, right: "Light Blue",   notes: "" },
  { name: "Dust",         tier: 2, type: "breed", left: "Stone",        seed: 1, right: "White",        notes: "" },
  { name: "Feather",      tier: 2, type: "breed", left: "White",        seed: 1, right: "Chicken",      notes: "" },
  { name: "Flint",        tier: 2, type: "breed", left: "Gravel",       seed: 1, right: "Gray",         notes: "" },
  { name: "Glow Berries", tier: 2, type: "breed", left: "Apple",        seed: 1, right: "Bone",         notes: "" },
  { name: "Gravel",       tier: 2, type: "breed", left: "Stone",        seed: 1, right: "Gray",         notes: "" },
  { name: "Honeycomb",    tier: 2, type: "breed", left: "Glow Berries", seed: 1, right: "Yellow",       notes: "" },
  { name: "Ink",          tier: 2, type: "breed", left: "Water",        seed: 1, right: "Black",        notes: "" },
  { name: "Lava",         tier: 2, type: "craft", left: "",             seed: 0, right: "",             notes: "Craft: Lava Chicken" },
  { name: "Netherrack",   tier: 2, type: "breed", left: "Stone",        seed: 1, right: "Red",          notes: "" },
  { name: "Oak",          tier: 2, type: "breed", left: "Brown",        seed: 1, right: "Green",        notes: "" },
  { name: "Sand",         tier: 2, type: "breed", left: "Stone",        seed: 1, right: "Yellow",       notes: "" },
  { name: "Snow",         tier: 2, type: "breed", left: "White",        seed: 1, right: "Water",        notes: "" },
  { name: "Stone",        tier: 2, type: "breed", left: "Water",        seed: 1, right: "Gray",         notes: "" },
  { name: "String",       tier: 2, type: "breed", left: "Ink",          seed: 1, right: "Oak",          notes: "" },
  { name: "Tuff",         tier: 2, type: "breed", left: "Flint",        seed: 1, right: "Stone",        notes: "" },
  { name: "Water",        tier: 2, type: "craft", left: "",             seed: 0, right: "",             notes: "Craft: Water Chicken" },
  // Tier 3
  { name: "Basalt",        tier: 3, type: "breed", left: "Coal",          seed: 2, right: "Nether Quartz", notes: "" },
  { name: "Coal",          tier: 3, type: "breed", left: "Flint",         seed: 2, right: "Oak",           notes: "" },
  { name: "Copper",        tier: 3, type: "breed", left: "Brown",         seed: 2, right: "Yellow",        notes: "" },
  { name: "Glowstone",     tier: 3, type: "breed", left: "Nether Quartz", seed: 2, right: "Yellow",        notes: "" },
  { name: "Iron",          tier: 3, type: "breed", left: "Flint",         seed: 2, right: "Bone",          notes: "" },
  { name: "Lapis",         tier: 3, type: "breed", left: "Blue",          seed: 2, right: "Stone",         notes: "" },
  { name: "Leather",       tier: 3, type: "breed", left: "String",        seed: 2, right: "Brown",         notes: "" },
  { name: "Nether Quartz", tier: 3, type: "breed", left: "Stone",         seed: 2, right: "Iron",          notes: "" },
  { name: "Nickel",        tier: 3, type: "breed", left: "Bone",          seed: 2, right: "Green",         notes: "" },
  { name: "Redstone",      tier: 3, type: "breed", left: "Red",           seed: 2, right: "Sand",          notes: "" },
  { name: "Rotten",        tier: 3, type: "breed", left: "Pink",          seed: 2, right: "Bone",          notes: "" },
  // Tier 4
  { name: "Aluminium",    tier: 4, type: "breed", left: "Flint",         seed: 3, right: "Iron",          notes: "" },
  { name: "Black Quartz", tier: 4, type: "breed", left: "Nether Quartz", seed: 3, right: "Black",         notes: "" },
  { name: "Fluorite",     tier: 4, type: "breed", left: "Blue",          seed: 3, right: "Nether Quartz", notes: "" },
  { name: "Glass",        tier: 4, type: "breed", left: "Coal",          seed: 3, right: "Sand",          notes: "" },
  { name: "Gold",         tier: 4, type: "breed", left: "Yellow",        seed: 3, right: "Iron",          notes: "" },
  { name: "Lead",         tier: 4, type: "breed", left: "Iron",          seed: 3, right: "Cyan",          notes: "" },
  { name: "Netherwart",   tier: 4, type: "breed", left: "Brown",         seed: 3, right: "Glowstone",     notes: "" },
  { name: "Osmium",       tier: 4, type: "breed", left: "Iron",          seed: 3, right: "Nether Quartz", notes: "" },
  { name: "Rubber",       tier: 4, type: "breed", left: "Oak",           seed: 3, right: "Orange",        notes: "" },
  { name: "Silicon",      tier: 4, type: "breed", left: "Clay",          seed: 3, right: "Sand",          notes: "" },
  { name: "Silver",       tier: 4, type: "breed", left: "Iron",          seed: 3, right: "Bone",          notes: "" },
  { name: "Soul Sand",    tier: 4, type: "breed", left: "Nether Quartz", seed: 3, right: "Sand",          notes: "" },
  { name: "Soul Soil",    tier: 4, type: "breed", left: "Soul Sand",     seed: 3, right: "Rotten",        notes: "" },
  { name: "Spider Eye",   tier: 4, type: "breed", left: "Rotten",        seed: 3, right: "String",        notes: "" },
  { name: "Sulfur",       tier: 4, type: "breed", left: "Coal",          seed: 3, right: "Yellow",        notes: "" },
  { name: "Tin",          tier: 4, type: "breed", left: "Iron",          seed: 3, right: "Gray",          notes: "" },
  { name: "Zinc",         tier: 4, type: "breed", left: "Bone",          seed: 3, right: "Clay",          notes: "" },
  // Tier 5
  { name: "Blaze Rod",        tier: 5, type: "breed", left: "Gold",  seed: 4, right: "Lava",       notes: "" },
  { name: "Certus Quartz",    tier: 5, type: "craft", left: "",      seed: 0, right: "",            notes: "Craft: Certus Quartz Chicken" },
  { name: "Diamond",          tier: 5, type: "breed", left: "Glass", seed: 4, right: "Gold",        notes: "" },
  { name: "Endstone",         tier: 5, type: "breed", left: "Stone", seed: 4, right: "Light Gray",  notes: "" },
  { name: "Niter",            tier: 5, type: "breed", left: "Sand",  seed: 4, right: "Sulfur",      notes: "" },
  { name: "Obsidian",         tier: 5, type: "breed", left: "Water", seed: 4, right: "Lava",        notes: "" },
  { name: "Prismarine Shard", tier: 5, type: "breed", left: "Water", seed: 4, right: "Lapis",       notes: "" },
  { name: "Slime",            tier: 5, type: "breed", left: "Clay",  seed: 4, right: "Lime",        notes: "" },
  // Tier 6
  { name: "Breeze",                 tier: 6, type: "breed", left: "Snow",          seed: 5, right: "Feather",    notes: "" },
  { name: "Chorus Fruit",           tier: 6, type: "breed", left: "Purple",        seed: 5, right: "Endstone",   notes: "" },
  { name: "Emerald",                tier: 6, type: "breed", left: "Diamond",       seed: 5, right: "Green",      notes: "" },
  { name: "Ender Pearl",            tier: 6, type: "breed", left: "Diamond",       seed: 5, right: "Netherwart", notes: "" },
  { name: "Ghast Tear",             tier: 6, type: "breed", left: "Bone",          seed: 5, right: "Blaze Rod",  notes: "" },
  { name: "Quartz Enriched Copper", tier: 6, type: "breed", left: "Certus Quartz", seed: 5, right: "Copper",     notes: "" },
  { name: "Quartz Enriched Iron",   tier: 6, type: "breed", left: "Certus Quartz", seed: 5, right: "Iron",       notes: "" },
  { name: "Skystone",               tier: 6, type: "craft", left: "",              seed: 0, right: "",           notes: "World Engine: Skystone Chicken" },
  // Tier 7
  { name: "Amethyst Shard",     tier: 7, type: "breed", left: "Ghast Tear", seed: 6, right: "Magenta",      notes: "" },
  { name: "Netherite",          tier: 7, type: "breed", left: "Diamond",    seed: 6, right: "Gold",          notes: "" },
  { name: "Otherrock",          tier: 7, type: "breed", left: "Skystone",   seed: 6, right: "Stone",         notes: "" },
  { name: "Platinum",           tier: 7, type: "breed", left: "Nickel",     seed: 6, right: "Silver",        notes: "" },
  { name: "Prismarine Crystal", tier: 7, type: "breed", left: "Diamond",    seed: 6, right: "Nether Quartz", notes: "" },
  { name: "Uranium",            tier: 7, type: "breed", left: "Redstone",   seed: 6, right: "Ender Pearl",   notes: "" },
  { name: "XP",                 tier: 7, type: "breed", left: "Green",      seed: 6, right: "Emerald",       notes: "" },
  // Tier 8
  { name: "Draconium",   tier: 8, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Draconium Chicken" },
  { name: "Nether Star", tier: 8, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Nether Star Chicken" },
  // Tier 9
  { name: "Antimatter",         tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "Antiprotonic Nucleosynthesizer: Antimatter Chicken" },
  { name: "Awakened Draconium", tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "Fusion Crafting Core: Awakened Draconium Chicken" },
  { name: "Chaos",              tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "Fusion Crafting Core: Chaos Chicken" },
  { name: "Neutronium",         tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Neutronium Chicken" },
  { name: "Timey Wimey",        tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Timey Wimey Chicken" },
];

const CHICKEN_LOOKUP = new Map(CHICKEN_DATA.map(c => [c.name, c]));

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
