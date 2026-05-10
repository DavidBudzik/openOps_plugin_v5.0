# OpenOps Design — Codex Plugin

**Version 5.0.0 · Export Workflow Edition**

A Codex plugin that produces on-brand OpenOps deliverables — slides, banners, social posts, case-study covers, web product UI, internal collateral, and reusable deck exports — using the Figma-derived OpenOps brand baseline.

The plugin ships with the full asset library bundled inside, so it works fully offline and is portable across machines.

## What's new in v5.0

- Codex plugin manifest at `.codex-plugin/plugin.json`.
- Reusable deck export pipeline: adapted Markdown → HTML → 2x PNG renders → image-based PPTX.
- OpenOps `PATTERN-SLIDE-PANEL` references for commercial/customer decks.
- Bundled Satoshi and Inter font assets for deck rendering.
- Example adapted sources for Capgemini, Informa Mutual Action Plan, and Informa Jumpstart SOW.

## What's new in v4.3 (Atmospheric Edition)

- **RAIL slot retired** — replaced by BREATH (white-space slot) across the Fibonacci Layout System.
- **Atmospheric backgrounds default** — slide-family canvases default to bg images instead of flat `#0f0f14`.
- **Body-copy baseline raised** to 24 px for slide / collateral outputs.
- **ICON slot** integrated with the 31-mark icon library (`assets/icons/`).
- **System-wide logo placement rule** applied to all canvas families.
- **8 specialist agents** ship alongside the core skill (brand-validator + 7 usage agents).

## What's new in v4.1 (additive)

v4.1 expanded the bundled asset library without changing the v4.0 brand canon. Added logo export files, PNG icon fallbacks, and the LinkedIn company logo.

## What's new in v4.0 (breaking)

The previous two-canon model (Precision Dark brandbook + Figma snapshot kept as parallel canons) is gone. The Figma-derived baseline is now the **single canonical brand system**. Brandbook content survives wherever Figma is silent, mostly for bundled assets.

| Concern | v3.x (was) | v4.0 (now) |
|---|---|---|
| Brand green | `#AAFF01` | **`#aaff00`** |
| Page surface | `#0c0c18` | **`#0f0f14`** |
| Heading typeface | Inter ExtraBold/Black | **Satoshi Bold + Inter body** |
| Radius | 4 / 7 / 12 / 16 px ladder | **6 / 8 / 10 / 15 px scale** |
| Tag system | not defined | **5-color (Red/Cyan/Purple/Green/Orange)** |
| 4 px lime→teal accent line | mandatory on every collateral | **REMOVED** |
| `references/design-figma.md` | active sibling reference | **deprecated stub, folded into `design.md`** |

Existing v3.x deliverables that use the deprecated values become legacy. See `docs/changelog.md` for the full migration table.

## What's inside

```
openops-design/
├── .claude-plugin/plugin.json           ← manifest (name, version, skills, agents)
├── skills/openops-design/
│   ├── SKILL.md                          ← Claude entry point (terse, imperative)
│   ├── references/
│   │   ├── design.md                     ← source of truth: tokens, type, rules
│   │   ├── layout-system.md              ← Fibonacci Layout System v1.0 (23 patterns)
│   │   ├── layout-system-playbook.html   ← visual pattern catalog (agent-first)
│   │   └── components.md                 ← per-format recipes (collateral + web product)
│   ├── assets/
│   │   ├── registry.md                   ← asset index — paths and usage rules
│   │   ├── component-map.md              ← marketing deliverable taxonomy
│   │   ├── logos/              (5)       ← canonical logo SVGs
│   │   ├── logo-exports/      (12)       ← PNG/SVG export files from the brandbook
│   │   ├── icons/                        ← 31-mark icon library
│   │   │   ├── svg/           (31)       ← vector icons
│   │   │   └── png/16|32|64/  (93)       ← raster fallbacks at 3 sizes
│   │   ├── backgrounds/       (10)       ← pre-approved JPGs + PNGs (no bg-04)
│   │   └── social/             (1)       ← LinkedIn company logo
│   └── examples/
│       ├── index.md                      ← examples index — read first
│       ├── boilerplate/                  ← base.html shell + CSS vars
│       ├── collateral/                   ← linkedin-banner, slide-cover
│       ├── web-ui/                       ← navbar
│       ├── react/                        ← Navbar, Card, Tag (TSX)
│       └── scripts/                      ← render.js (Playwright)
├── agents/
│   ├── brand-validator.md               ← auto-validates deliverables against anti-patterns
│   ├── openops-color-usage.md           ← color token enforcement
│   ├── openops-typography-usage.md      ← Satoshi/Inter type hierarchy rules
│   ├── openops-logo-usage.md            ← logo placement and sizing rules
│   ├── openops-spacing-grid.md          ← spacing and grid discipline
│   ├── openops-layout-deck-hero.md      ← hero slide pattern agent
│   ├── openops-layout-deck-two-column.md ← two-column slide pattern agent
│   ├── openops-layout-deck-four-stat.md ← four-stat slide pattern agent
│   ├── openops-layout-deck-process-steps.md ← process steps slide pattern agent
│   └── openops-layout-deck-quote.md     ← quote slide pattern agent
├── docs/
│   ├── installation.md                   ← how to install + uninstall the old version
│   ├── usage.md                          ← how to invoke + what's bundled
│   ├── customization.md                  ← how to edit tokens or extend the skill
│   └── changelog.md                      ← v3 → v4 migration notes
└── README.md                             ← this file
```

## How to install

See `docs/installation.md`. Quick version:

1. Uninstall any older `openops-design` plugin in Cowork's plugin settings.
2. Drop the `.plugin` file into Cowork.
3. Click "Install" on the rich preview.
4. Trigger with `/openops-design` or by saying "OpenOps style".

## How to invoke

```
/openops-design  i need a linkedin banner
/openops-design  build me a 16:9 slide cover for our Q2 review
/openops-design  scaffold the case-study lobby page in our web style
/openops-design  give me the navbar + CTA band as React components
```

The skill auto-loads `references/design.md`, applies the baseline rules (logo discipline, exact `#aaff00`, Satoshi headings, Inter body), and uses the real bundled assets.

## Maintenance

When the upstream Figma file or brandbook updates, repackage this plugin — see `docs/customization.md`.

## Author

David Budzik — bzik.david@gmail.com

---

*This plugin is a self-contained snapshot of the OpenOps brand system, reconciled to the live Figma file (`NTrZ1ybwYafqK64CGdmoWW`) as of 2026-04-26. It supersedes all previous OpenOps brand guidelines.*## What's new in v4.9 (Full Instructions Edition · May 2026)

Adds a **complete instruction set for working-document decks** (3–6 slide customer-shareable cover documents) plus **two bundled reference example decks**. The instruction set covers every pattern, every conflict resolved, the full design system, pre-flight checklist, and 7 supplementary patterns extracted from the Systemic Verdure brand-philosophy test.

### New folder: `pov-instructions/`

Six focused files, 2,232 lines total:

- `00-START-HERE.md` — index, scope, file map, workflow
- `01-PATTERNS.md` — every visual pattern with full CSS + HTML (chrome, background, cover, header 60/40 row, LEFT-STAT, anchor cards, table, decision gates, calendar, tripwire system)
- `02-CONFLICTS-RESOLVED.md` — 14 conflicts hit during the Informa PoV deck with Symptom → Root cause → Fix
- `03-DESIGN-SYSTEM.md` — color tokens, font stack, type scale per region, surfaces, unified atmospheric gradient, anti-patterns
- `04-CHECKLIST.md` — pre-flight verification mapped back to specific conflicts
- `05-PATTERNS-FROM-VERDURE-TEST.md` — 7 supplementary patterns (pull-quote, metaphor rows, radial diagram, color swatches, type specimens, decode rows, signature closer) translated from deprecated v2.x Systemic Verdure colors to current v4.x brand

### New folder: `examples/`

- `informa-pov-deck.html` — 4-slide working document (Anchors Cover & Gap-Filler) — canonical reference for the pov-instructions
- `informa-deck.html` — 18-slide Commercial Offer — canonical reference for the larger LESSONS-LEARNED

### New root-level files

- `LESSONS-LEARNED.md` (existing, updated to v4.4 with Lessons 11–14)
- `PoV-COVER-DECK-RECIPE.md` — single-file recipe for working-document decks (alternative to the decomposed pov-instructions/)

When generating a new working-document deck:
1. Read `pov-instructions/00-START-HERE.md` first
2. Pick variants per slide from `01-PATTERNS.md` and `05-PATTERNS-FROM-VERDURE-TEST.md`
3. Compose using `03-DESIGN-SYSTEM.md` tokens
4. If anything breaks, consult `02-CONFLICTS-RESOLVED.md`
5. Run `04-CHECKLIST.md` before delivery

