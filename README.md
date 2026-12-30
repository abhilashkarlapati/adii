# AURELIA — Atelier of Architecture & Timeless Objects

A live, interactive static website blending **classic editorial architecture aesthetics** (warm alabaster palette, antique brass accents, serif display typography, golden-ratio proportions) with a **modern UI** (frosted-glass navigation, Alabaster Light / Obsidian Dark theme switcher, category filtering, Specimen Inspector modal, Saved Dossier drawer, interactive Materiality Library, and live studio clocks).

## Features

- **Classic & Modern Visual Design:** `Cormorant Garamond` serif headings paired with `Plus Jakarta Sans` UI copy, hairline borders, and tactile subtle grain.
- **Alabaster Light / Obsidian Dark Mode:** Instant theme toggle persisted in `localStorage`.
- **Interactive Curated Collection:** Category filters (`All`, `Architecture`, `Furniture`, `Lighting`, `Horology`), custom editorial photography, bespoke architectural elevation SVGs, and a live ticking analog **Chronos Wall Dial**.
- **Specimen Inspector & Saved Dossier:** Inspect full material and dimensional specs in a modal and bookmark works into a slide-over Dossier drawer that attaches directly to the inquiry form.
- **Materiality Atelier:** Interactive tactile swatch switcher (`Roman Travertine`, `Smoked Walnut`, `Unlacquered Antique Brass`, `Obsidian Basalt`).
- **Live Studio Clocks:** Real-time clocks and studio open/appointment statuses for Milan, Zürich, and Tokyo.

## Run Locally

### Option 1 — Open directly
Open `index.html` in any modern web browser.

### Option 2 — Run the included zero-dependency Windows live server
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8080
```
Then visit `http://localhost:8080/`.

## Project Structure

- `index.html` — Page structure and sections
- `styles.css` — Light/Dark theme tokens, responsive layouts, glassmorphism, animations
- `app.js` — Collection filtering, live clocks, modals, saved dossier drawer, material switcher, and inquiry form
- `assets/` — Editorial architectural and lighting imagery
- `serve.ps1` — Zero-dependency PowerShell HTTP static server
