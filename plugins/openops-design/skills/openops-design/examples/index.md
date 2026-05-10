# Examples Index

Read this first. Then `Read` only the specific file you need.
Do not load all examples — load one at a time.

---

## Boilerplate

| File | Use |
|---|---|
| `boilerplate/base.html` | Start here — full HTML shell, CSS vars, font loading, reset, logo + ambient pattern helpers |

---

## Collateral (HTML)

Standalone HTML files. Wrap in the boilerplate shell to render.

| File | Deliverable | Dimensions |
|---|---|---|
| `collateral/linkedin-banner.html` | LinkedIn company / personal banner | 1584 × 396 |
| `collateral/slide-cover.html` | Slide title / cover | 1920 × 1080 |

---

## Web UI (HTML)

Standalone HTML fragments. Include boilerplate CSS vars for correct token rendering.

| File | Component | Notes |
|---|---|---|
| `web-ui/navbar.html` | Desktop navbar | 1440 × 74, includes CTA button |

---

## React (TSX)

Typed components using inline styles with CSS variable tokens.
Requires CSS vars from `boilerplate/base.html` loaded in root `index.html`.

| File | Component | Notes |
|---|---|---|
| `react/Navbar.tsx` | Navbar | Typed, inline styles with CSS vars |
| `react/Card.tsx` | Content card | Hover state included |
| `react/Tag.tsx` | Tag chip | All 5 color variants |

---

## Scripts

The scripts in `scripts/` cover one-off rendering and the full deck distribution pipeline. For a deck package, run them from a deck working directory alongside `slides/`, `assets/`, and `manifest.json`.

| File | Stage | Input | Output |
|---|---|---|---|
| `scripts/render.js` | one slide | one `.html` | one `.png` at 2× DPR |
| `scripts/render-all.mjs` | batch | every `slides/*.html` | every `renders/*.png` |
| `scripts/build-pptx.mjs` | assemble | `manifest.json` + `renders/*.png` | one image-based `.pptx` with editable overlays |
| `scripts/convert-to-pdf.mjs` | export | one `.pptx` | one `.pdf` via LibreOffice |

Read `scripts/README.md` first. It documents the manifest schema, when to add overlays versus leaving content baked in, the two-render trick for slides where an overlay would collide with baked text, and font/theme caveats.

---

## Adding a new example

1. Create the standalone file in the right subfolder.
2. Add one row to the matching table above.
3. Done — no other files need updating.

## Adding a new category

1. Create subfolder under `examples/`.
2. Add a new section to this file.
