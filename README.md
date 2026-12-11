# Stoneblock 4 Tracker

A static, client-side progress tracker for **Stoneblock 4** (Minecraft modpack).
No backend, no build step — open `index.html` and it works.

## Pages

| Page | What it is |
|------|------------|
| `index.html` | Main tracker — 🐔 Chickens, 🐄 Cows, 🧠 HNN (Hostile Neural Networks) |
| `tree.html`  | 🌳 Chicken Tree — visual breed/craft ancestry for all 94 chickens |

## Features

- **Chickens** — 94 entries across 9 tiers, filter by tier / craft-breed / owned.
  Expand a row to see the exact breed recipe (`left + seed + right → result`).
- **Cows** — 68 entries grouped by mod, filter by obtain method (loot / breed / wand).
- **HNN** — 118 neural network models grouped by letter, with basic-train tracking.
- **6 themes** — Stoneblock, Nether, The End, Deep Dark, Overworld, Mesa.
  The choice persists in `localStorage` and is applied before first paint
  (no flash of un-themed content).
- **Save / Export / Import** — autosaves to `localStorage` (400 ms debounce),
  exports a `sb4-tracker.json` bundle, imports it back.

## Data & storage

Everything is stored **in your browser only** — `localStorage` key `sb4-tracker`
(legacy key `sb4-chicken-tracker` is still read on load). Nothing is sent to a
server. Use Export before clearing browser data, or to move progress to
another machine.

## Local development

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Files

```
index.html    shell: header, tab bar, filter bars, tables
tracker.css   full design system (dark-panel theme + 6 palettes)
tracker.js    chicken/cow/HNN datasets, state, rendering, persistence
theme.js      theme picker UI (critical bootstrap is inlined in <head>)
tree.html     chicken tree shell
tree.js       chicken tree rendering + ancestry builder
```

## Credits

Modpack data for Stoneblock 4. Built as a single-file-per-concern static site
so it can be hosted on GitHub Pages with zero infrastructure.
