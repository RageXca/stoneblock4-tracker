# Stoneblock 4 Tracker

A static, client-side progress tracker for **Stoneblock 4** (Minecraft modpack).
No backend, no build step — open `index.html` and it works.

## Pages

| Page | What it is |
|------|------------|
| `index.html` | Main tracker — 🐔 Chickens, 🐄 Cows, 🧠 HNN (Hostile Neural Networks) |
| `tree.html`  | 🌳 Chicken Tree — visual breed/craft ancestry for all 94 chickens |
| `planner.html` | 🐔 Chicken Planner — plan your breeding runs and see the recipe for each target |

## Features

- **Chickens** — 94 entries across 9 tiers, filter by tier / craft-breed / owned.
  Expand a row to see the exact breed recipe (`left + seed + right → result`).
- **Cows** — 68 entries grouped by mod, filter by obtain method (loot / breed / wand).
- **HNN** — 118 neural network models grouped by letter, with basic-train tracking.
- **Chicken Planner** — a worksheet of the chickens you're working toward.
  Type a chicken name and its tier and recipe fill in automatically from the
  tracker dataset (`Oak + Seed 1 + Red → Apple`). Craft vs breed is mutually
  exclusive, and each row expands into a full recipe editor with notes.
- **6 themes** — Stoneblock, Nether, The End, Deep Dark, Overworld, Mesa.
  The choice persists in `localStorage` and is applied before first paint
  (no flash of un-themed content).
- **Save / Export / Import** — autosaves to `localStorage` (400 ms debounce),
  exports a `sb4-tracker.json` bundle, imports it back.

## Data & storage

Everything is stored **in your browser only**. Nothing is sent to a server.

| App | localStorage key | Export file |
|-----|------------------|-------------|
| Tracker | `sb4-tracker` (legacy `sb4-chicken-tracker` also read) | `sb4-tracker.json` |
| Planner | `sb4-planner` | `sb4-planner.json` |

Use Export before clearing browser data, or to move progress to another machine.
The two apps keep separate saves, so clearing the tracker does not touch your plans.

## Local development

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Files

```
index.html      shell: header, tab bar, filter bars, tables
tracker.css     full design system (dark-panel theme + 6 palettes)
tracker.js      cow/HNN datasets, state, rendering, persistence
theme.js        theme picker UI (critical bootstrap is inlined in <head>)
tree.html       chicken tree shell
tree.js         chicken tree rendering + ancestry builder
planner.html    planner shell + row template
planner.css     planner-specific styles (strips, expanded editor, sticky name column)
planner.js      planner state, rendering, autofill, persistence, import/export
chicken_data.js the 94 chickens — single source of truth, loaded first and
                shared by tracker.js, tree.js and planner.js
```

## Credits

Modpack data for Stoneblock 4. Built as a single-file-per-concern static site
so it can be hosted on GitHub Pages with zero infrastructure.
