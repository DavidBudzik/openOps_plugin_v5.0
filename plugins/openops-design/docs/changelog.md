# Changelog

## v4.4.0 — 2026-05-03 — Panel Edition

**Minor, additive.** Introduces `PATTERN-SLIDE-PANEL` as the plugin-wide default for slide deliverables. No breaking changes for existing v4.3 collateral or web-product deliverables.

### New

- **`PATTERN-SLIDE-PANEL`** — three-layer glass surface composition pulled from Figma file `OcF8XitcsE3bnUoOp2ZTPT`. Structure: `OpenOps-BG-01.jpg` gradient atmosphere → translucent panel-body (`rgba(255,255,255,0.10)`) → dark glass cells (`rgba(0,0,0,0.45)`), separated by 1-px divider gaps. 83-px breathing room below the panel exposes the background gradient. Five panel sub-grids (A–E): 4-quadrant, 2-stat + summary, waterfall + included, 2-row 2-col stat, actions + CTA. Partner logo opt-in slot in the top-right HEADLINE zone.
- **`references/deck-pattern-translucent.md`** — canonical reference for PATTERN-SLIDE-PANEL. Contains the 5 sub-grids (A–E), exact pixel measurements (1920 × 1080), per-slide structural recipes, and CSS boilerplate for the three-layer glass surface.
- **`assets/logos/partners/`** — 46 partner / integration logos for co-marketing decks (AWS, Azure, GCP, Slack, Jira, Datadog, Snowflake, and others).
- **`assets/backgrounds/`** — 6 new atmospheric backgrounds (`ChatGPT-Image-May-3-2026-*.png`) for slide canvases.

### Changed

- **`PATTERN-SLIDE-PANEL` is now the default** for all slide deliverables (`SKILL.md` step 3). `PATTERN-SLIDE-CONTENT` (cards-on-canvas) is an opt-in for technical / internal decks.
- **Asset filenames normalized** — all background and partner-logo filenames now use hyphen-separated slugs. Spaces, `=` signs, commas, and parentheses removed. Files affected: `OpenOps-BG-01.jpg` (was `OpenOps - BG - 01.jpg`), 46 partner logos (was `Company=Name.png` pattern), 6 ChatGPT-generated backgrounds.
- **All agent `model` fields** changed from the hardcoded `claude-sonnet-4-6` to the `sonnet` alias so agents resolve to the current Sonnet model without manual updates on model retirement.
- **`SKILL.md` step 3 partner-logo path** corrected from `assets/integration-logos/` (dead path) to `assets/logos/partners/`.
- **`assets/registry.md`** — background entry corrected from `OpenOps - BG - 01.png` (wrong extension, spaces) to `OpenOps-BG-01.jpg`.

### Files affected

- `.claude-plugin/plugin.json` — version 4.3.0 → 4.4.0; description rewritten.
- `skills/openops-design/SKILL.md` — PATTERN-SLIDE-PANEL added as default; partner-logo path fixed.
- `skills/openops-design/references/deck-pattern-translucent.md` — NEW.
- `skills/openops-design/references/design.md` — background filename updated.
- `skills/openops-design/references/layout-system.md` — background filename updated.
- `skills/openops-design/references/components.md` — background filename updated in CSS boilerplate.
- `skills/openops-design/assets/registry.md` — background entry corrected.
- `skills/openops-design/assets/logos/partners/` — 46 NEW partner logo files.
- `skills/openops-design/assets/backgrounds/` — 6 new atmospheric backgrounds; all filenames normalized.
- `agents/*.md` — model field changed to `sonnet` alias (all 10 agents).

### Migration guide for v4.3 deliverables

- Background `url()` references: `url('assets/backgrounds/OpenOps - BG - 01.jpg')` → `url('assets/backgrounds/OpenOps-BG-01.jpg')`
- Partner logo `src`: `assets/logos/partners/Company=Slack.png` → `assets/logos/partners/Company-Slack.png`
- Existing slides without a panel continue to validate — `PATTERN-SLIDE-PANEL` is the new default for new work only.

---

## v4.3.0 — 2026-04-30 — Atmospheric Edition

**Minor, additive + one deprecation.** The pattern library is unchanged in shape; what changes is how each pattern reads slot roles, what its default canvas mode is, and how it carries body copy and small visuals. Four refinements after a real-deck test surfaced opportunities to tighten the system.

### Changed

- **RAIL slot retired.** The 1u/2u solid accent column previously declared on PATTERN-SLIDE-COVER, -CONTENT, -QUOTE, -DIVIDER, -BANNER-A, -BANNER-C, -COVER-A, -COVER-B is now read as **BREATH**. Geometry unchanged — the same coordinates still tile the grid the same way — but the block is now empty (pure canvas or atmospheric gradient) rather than carrying a solid lime fill. The "one accent moment" rule is satisfied by an eyebrow word, a stat number, or the gradient field. RAIL remains in the slot vocabulary as a backward-compat alias for BREATH, so existing v4.2 deliverables continue to validate. New work should use BREATH directly. Documented in `references/layout-system.md` §4.0.5.
- **Atmospheric backgrounds become the default for slide-family canvases.** Previously Mode 2 was the exception; now PATTERN-SLIDE-COVER, -CONTENT, -STATS, -STATS-4, -QUOTE, -DIVIDER all default to a specific `assets/backgrounds/bg-*.jpg` with the directional dark overlay (per `design.md` §15). Default mapping per pattern documented in `references/layout-system.md` §4.0.6. Solid `#0f0f14` canvas remains an opt-out via `"bg_opt_out": true` in the pattern instance.
- **Body-copy baseline raised.** Updated type-sizing-by-block-height table in `references/layout-system.md` §5 step 4: body 16 → 24 px on 8u and 13u blocks; sub-copy 17 → 28 px under headlines; small-block body 14 → 18 px. Display sizes unchanged. Line-height tightened from 1.6 → 1.55 to keep reading rhythm at the larger sizes. The result is body copy that reads as primary content, not a supporting label.
- **ICON slot added.** New slot in §5 vocabulary. Sized as `floor((0.6 × 1u) / 4) × 4` px — 48 px on slide/square/portrait/poster, 28 px on banner, 72 px on case-study cover. Lives at the top of cards (DETAIL, STAT, CAPTION) above the headline or stat. Replaces decorative bullets, partner-card arrows, and category markers throughout the deck. Icon library is the bundled 31-mark `assets/icons/svg/ic-*.svg` set. ICON is additive — it lives inside other slots rather than consuming its own block.

### Files affected

- `.claude-plugin/plugin.json` — version 4.2.0 → 4.3.0; description rewritten.
- `skills/openops-design/SKILL.md` — version frontmatter bumped.
- `skills/openops-design/references/layout-system.md` — §4.0.5 RAIL retired, §4.0.6 atmospheric bg default, ICON slot added to vocabulary, §5 step-4 type table updated.
- `skills/openops-design/references/layout-system-playbook.html` — same updates mirrored.

### Migration guide for v4.2 deliverables

Mechanical search-and-replace:

| Find | Replace |
|---|---|
| `<div class="rail" ...>` | `<div class="breath" ...>` (or remove if it carried only a solid fill) |
| Body copy `font-size: 16-18px` on 8u/13u blocks | `font-size: 24px; line-height: 1.55` |
| Sub-copy under headlines `font-size: 17-20px` | `font-size: 28px; line-height: 1.5` |
| Decorative bullet glyphs / arrows | replace with `<img src="assets/icons/svg/ic-*.svg" width="48" height="48">` |
| Slide canvas solid `#0f0f14` | `background-image: url('assets/backgrounds/bg-XX.jpg')` + directional overlay (per pattern's default in §4.0.6) |

Existing v4.2 deliverables continue to validate (RAIL aliases to BREATH, smaller body sizes pass with a warning) but won't match v4.3 visual baseline.

---

## v4.2.0 — 2026-04-30 — Fibonacci Layout System

**Minor, additive.** Brand tokens and surface treatments are unchanged. The skill now enforces a deterministic geometry layer on top of the brand tokens — composition rules go from "pick a hierarchy" to "pick a named pattern from a 23-pattern library, then drop content into named slots."

### New

- `references/layout-system.md` — the procedural Fibonacci Layout System v1.0. Defines the base-unit formula (`1u = floor(short_side / div / 4) * 4`, `div = 8` for banners else `13`), the 7-canvas table with `1u` precomputed, the named pattern library (23 patterns across square / portrait / slide / banner / poster / case-study cover families), the 5-step generation procedure, the §6 validation checklist, and the §7 anti-patterns specific to layout authoring.
- `references/layout-system-playbook.html` — bundled visual playbook. Black-and-white, brand-agnostic, agent-first reference. Every pattern carries an SVG topology diagram, a block spec table, a JSON spec block (machine-readable), siblings list, and use-when notes. Includes 3 variation tiers (content swap / pattern choice / new pattern creation) and 3 worked examples.
- **System-wide logo placement rule.** New §4.0 in `layout-system.md` and corresponding section in the playbook. Logo always at top-left at `(1u, 1u)`, height = `floor((0.45 × 1u) / 4) × 4`, with a `5u × 2u` safe zone the underlying block's content must respect. One documented opt-out: `PATTERN-ZOOM` (logo at bottom-right because top-left would compete with the speaker on a video call). Tier 3 new patterns inherit the default unless they explicitly opt out.
- **Three new patterns added in the same release** (the Phase 1 explorer surfaced gaps in the v1 library):
  - `PATTERN-SLIDE-STATS-4` — 4-up slide stats (5+5+5+5+3=23 width).
  - `PATTERN-SQ-E "Triple-Stat"` — 3-stat row on a square canvas (5+5+3=13 width).
  - `PATTERN-SQ-F "Vertical-List"` — 4-item numbered list on a square canvas.
- **Pattern-aware per-deck agents.** The five legacy agent files (`openops-layout-deck-hero`, `-two-column`, `-four-stat`, `-process-steps`, `-quote`) are rewritten to validate against the named patterns from `layout-system.md` instead of ad-hoc 540 × 304 explorer-scale coordinates. Each agent now loads `layout-system.md` + the specific pattern's JSON spec, validates real-canvas (1920 × 1080) coordinates, applies the §4.0 logo placement rule, and runs the §6 ten-item checklist.

### Changed

- Manifest and skill version bumped to 4.2.0.
- `plugin.json` description rewritten to mention the layout system and pattern library.
- `plugin.json` keywords: `satoshi` → removed (deprecated since v4.0); added `fibonacci-layout`, `layout-system`.
- `SKILL.md` workflow now branches: collateral / slide / social outputs load `layout-system.md` and follow the 5-step procedure; product UI bypasses it and stays on the existing 4-px grid (Fibonacci is a hierarchy tool, not a UI grid).
- `components.md` got a Part D — per-format Fibonacci recipes mapping each canvas to its default pattern (e.g., LinkedIn banner → `PATTERN-BANNER-A`, slide cover → `PATTERN-SLIDE-COVER`, social square → `PATTERN-SQ-A`).

### Migration guide

If you have v4.1 deliverables that hardcoded paddings (`26px`, `28px`, ad-hoc gutters), they continue to work standalone but no longer match the system. To bring them in line:

1. Detect the canvas, look up `1u` and the grid in §3 of `layout-system.md`.
2. Pick the named pattern that matches the layout's intent (use the §6 catalog).
3. Recompute block coordinates as `Fibonacci × 1u` multiples.
4. Apply the §4.0 logo placement rule (top-left at `(1u, 1u)`, height = `floor((0.45 × 1u) / 4) × 4`).
5. Run §6 validation.

### Files affected

- `.claude-plugin/plugin.json` — version 4.1.0 → 4.2.0; description rewritten; keywords trimmed and extended.
- `skills/openops-design/SKILL.md` — version frontmatter bumped; workflow branched; asset paths updated; layout-system reference added.
- `skills/openops-design/references/layout-system.md` — NEW.
- `skills/openops-design/references/layout-system-playbook.html` — NEW.
- `skills/openops-design/references/components.md` — Part D added.
- `agents/openops-layout-deck-hero.md` — rewritten as PATTERN-SLIDE-COVER validator.
- `agents/openops-layout-deck-two-column.md` — rewritten as PATTERN-SLIDE-CONTENT validator.
- `agents/openops-layout-deck-four-stat.md` — rewritten as PATTERN-SLIDE-STATS-4 validator.
- `agents/openops-layout-deck-process-steps.md` — rewritten as PATTERN-SLIDE-STATS validator (3-step variant).
- `agents/openops-layout-deck-quote.md` — rewritten as PATTERN-SLIDE-QUOTE validator.

---

## v4.1.0 — 2026-04-28 — Asset library expansion

**Minor, additive.** Brand tokens and composition rules are unchanged. The bundled asset library now includes the remaining approved brandbook exports that were previously referenced as upstream-only.

### New

- `assets/logo-exports/` — 12 original PNG/SVG logo export files.
- `assets/pictograms-png/` — 35 PNG pictogram fallbacks with normalized filenames.
- `assets/social/ln-company-logo.jpg` — LinkedIn company logo.
- `assets/collateral/email-signature.png` — approved email signature export.
- `assets/README.md` — quick asset registry and usage notes.

### Changed

- Manifest and skill version bumped to 4.1.0.
- `design.md`, `tokens.md`, `components.md`, `usage.md`, and `customization.md` now point to the bundled asset paths.
- Installation docs updated for the larger package size.

---

## v4.0.0 — 2026-04-26 — Reconciled Edition (single canon)

**Major. Breaking.** The two-canon model from v3.1 is gone. The Figma snapshot of the openops.com web product is now the single canonical brand system. Brandbook content survives wherever Figma is silent (logos, pictograms, backgrounds, output specs, composition rules).

### Breaking changes — what's deprecated

| v3.x (was) | v4.0 (now) | Reason |
|---|---|---|
| Brand green `#AAFF01` | **`#aaff00`** | Figma value wins |
| Page surface `#0c0c18` | **`#0f0f14`** | Figma value wins |
| Heading typeface Inter ExtraBold/Black | **Satoshi Bold + Inter body** | Figma uses Satoshi for headings |
| Radius ladder 4 / 7 / 12 / 16 px | **single `15px`** | Figma stores one radius var |
| 4 px lime→teal accent line (mandatory) | **REMOVED** | Figma doesn't assert it; reconciliation drops it |
| Two reference files (`design.md` + `design-figma.md`) | **single `design.md`** | `design-figma.md` folded in, becomes deprecation stub |
| Two-canon table in SKILL.md | **single workflow** | No more deliverable-type routing |
| Three non-negotiables | **Two** | Rule 03 (accent line) is gone |

### What survived from the brandbook

These weren't covered by Figma, so the brandbook content carried over:

- The 5-logo asset library + height-only sizing rules (§5)
- The 35-pictogram library + 4–9% opacity / white-filter usage rules (§6)
- The 8 backgrounds + Zoom + LinkedIn banner (§7)
- The 4-pt spacing scale (§3)
- The composition rules — three-layer hierarchy, asymmetry, pattern break, **one bioluminescent moment** (§9). Applies to collateral only; the web product follows Figma layouts as designed.
- Output specs for collateral (slide / banner / social / case-study cover dimensions) (§8.1)
- The eyebrow / meta label convention (Inter 700, 4-px tracked, uppercase) (§2.4)

### What was added from Figma

- Verbatim Figma tokens (colors, surfaces, borders, text)
- The 5-color tag system (Red / Cyan / Purple / Green / Orange) — net-new (§1.5)
- Effects (BG blur 30 px, FG blur 50 px) (§1.6)
- Layout primitives (1440 desktop / 375 mobile grids) (§4)
- Output specs for web product (§8.2)
- Web-product component recipes (Navbar, CTA band, Footer, Card, two-column body, sticky info card, testimonial) — moved into `components.md` Part B

### Migration guide for v3.x deliverables

Mechanical search-and-replace:

| Find | Replace |
|---|---|
| `#AAFF01` (or `#aaff01`) | `#aaff00` |
| `#0c0c18` | `#0f0f14` |
| `--oo-precision-dark` | `--oo-bg-primary` |
| `--oo-brand-green: #AAFF01` | `--oo-brand-green: #aaff00` |
| `--oo-radius-sm: 4px` (and md/lg/xl) | `--oo-radius: 15px` (single value) |
| Inter `font-weight: 800` or `900` headings | Satoshi `font-weight: 700` |
| `<div class="accent-line"></div>` | DELETE — accent line is gone |
| `--oo-grad-line: linear-gradient(180deg, #AAFF01, #00C9A7)` | DELETE — gradient is no longer the brand signature |

If you have v3.x deliverables in production that you can't update, they continue to work standalone — they just no longer match the v4.0 system. Treat them as legacy.

### Files affected

- `references/design.md` — full rewrite as merged source of truth
- `references/components.md` — full rewrite, Part A (collateral, new tokens) + Part B (web product)
- `references/examples.md` — boilerplate updated; Satoshi via Fontshare loaded; accent-line CSS removed
- `references/design-figma.md` — content removed; replaced with deprecation stub pointing to `design.md`
- `SKILL.md` — single-canon workflow; two non-negotiables; updated asset paths
- `README.md` — single-canon model; updated comparison table
- `.claude-plugin/plugin.json` — version 3.1.0 → 4.0.0; description rewritten; keywords trimmed

---

## v3.1.0 — 2026-04-26 — Figma extract added (two-canon model)

**Minor, additive.** No breaking changes. The skill is now aware of two parallel design canons.

### New

- `references/design-figma.md` — verbatim Figma snapshot of the openops.com web product (file `NTrZ1ybwYafqK64CGdmoWW`, pages `0:1` Cover and `4712:23833` Case Studies, extracted 2026-04-26). Contains tokens, Satoshi+Inter type scale (desktop + mobile), layout primitives, component inventory, page-architecture skeletons, content/copy patterns, and a deltas-vs-brandbook table.

### Changed

- `SKILL.md` now routes by deliverable type: brand collateral → `design.md`, web product → `design-figma.md`. Workflow is split into two parallel tracks (A and B). Asset-paths block updated.
- `components.md` gets a scope notice at the top — it covers brand collateral only; web-product recipes live in `design-figma.md` §4–§5.
- `README.md` documents the two-canon model with a comparison table and split invocation examples.

### Known divergences between canons (won't be auto-reconciled)

| Concern | Brandbook (`design.md`) | Figma (`design-figma.md`) |
|---|---|---|
| Brand green | `#AAFF01` | `#aaff00` |
| Page surface | `#0c0c18` | `#0f0f14` |
| Heading typeface | Inter ExtraBold/Black | Satoshi Bold |
| Default radius | 4 / 7 / 12 / 16 px ladder | `15 px` |
| Tag system | not defined | 5-color (Red/Cyan/Purple/Green/Orange) |
| Mandatory accent line | yes (4 px lime→teal, every deliverable) | not asserted |

These are documented gaps, not bugs. Reconciliation is an org-level decision (see `design-figma.md` §8).

---

## v3.0.0 — 2026-04-26 — Precision Dark Edition

**Major rewrite.** The skill is no longer a single inline SKILL.md — it is a properly packaged plugin with bundled assets, references, and documentation. The brand system itself has moved from "Systemic Verdure" (v2.0) to **Precision Dark** (March 2026 brandbook).

### Breaking changes — what's deprecated

| Old (Systemic Verdure v2.0) | New (Precision Dark v3.0) |
|---|---|
| Canvas: navy `#132541` | Canvas: `#0c0c18` (`--oo-precision-dark`) |
| Light mode supported | Dark only — Precision Dark is "always dark" |
| Type stack: Open Sans + Roboto (300/400/500/600 + 300/400/500) | Type stack: **Inter only** (300/400/500/700/800/900) |
| Open Sans capped at weight 600 | Inter goes to 900 (Black) — display weights are 800/900 |
| Eyebrow: 11px, `0.14em` letter-spacing | Eyebrow: 10px, **4px** letter-spacing (literal pixels, not em) |
| Bottom-edge gradient rule (optional) | **Mandatory left-edge 4px lime→teal accent line** on every deliverable |
| Hand-drawn SVG pictograms in markup | **Real 35-mark pictogram library bundled** (`assets/pictograms/`) |
| No bundled logos — used hand-coded geometry | **5 official logo SVGs bundled** (`assets/logos/`) |
| 12px max border-radius mentioned | Radius scale: `--radius-sm` 4px / `md` 7px / `lg` 12px / `xl` 16px (no rounded-full) |

### Tokens — full color migration

Every brand color has shifted or gained an OKLCH definition:

| Token | v2 | v3 |
|---|---|---|
| Lime | `#AAFF01` | `#AAFF01` (unchanged — the only constant) |
| Teal | `#00C9A7` | `#00C9A7` (unchanged) |
| Canvas | `#132541` (navy) | `#0c0c18` (precision-dark) |
| Foreground-on-accent | not formalized | `#110533` (`--oo-brand-dark`) |
| Body text on dark | `#ffffff` (`--t1`) | `#FFFFFF` (`--oo-text-primary`) |
| Secondary text | `rgba(255,255,255,.72)` | `#A0AEC0` (`--oo-text-secondary`) |
| Tertiary text | `rgba(255,255,255,.55)` | `rgba(255,255,255,0.35)` (`--oo-text-tertiary`) |
| Card surface | `--surface-card` ad hoc | `rgba(255,255,255,0.04)` (`--oo-surface-card`) |
| Border subtle | `rgba(255,255,255,.09)` | `rgba(255,255,255,0.07)` (`--oo-border-subtle`) |

### Three non-negotiable rules — surfaced for the first time

The new SKILL.md leads with these:

1. Never distort the logo (height-only sizing, never recolour, rotate, or apply effects).
2. Brand green is exactly `#AAFF01` — no substitutes.
3. The 4px lime→teal vertical accent line is mandatory on every slide, banner, social post, and template.

These existed implicitly in v2 but were not enforced. v3 makes them prerequisites for any output.

### Architecture changes

- Single inline SKILL.md → split into SKILL.md + 3 references (design / components / examples)
- No bundled assets → 5 logos + 35 pictograms + 8 backgrounds bundled
- No installation/usage/customization docs → 4 docs files added
- Deferred reference files (`references/tokens.md`, `references/components.md`, `references/platform-mapping.md`) that v2 promised but never shipped → actually present in v3

### Output specs

| Format | v2 | v3 |
|---|---|---|
| LinkedIn company banner | unspecified — used 1128×191 by default | **1584 × 396** (per brandbook v2.0) |
| Slide | implied 16:9 | **1920 × 1080** explicit |
| Square social | not covered | **1080 × 1080** added |
| Landscape social | not covered | **1200 × 628** added |
| Case study cover | not covered | **A4 / Letter** added |

### What's NOT in v3 (deferred)

- Light mode — Precision Dark is dark-only by spec. Light variants of the brand are not supported.
- React component code — examples are HTML/CSS only. A React/JSX recipe set could be added in a future minor version.
- Figma variable export — referenced in design.md §15 but no `.json` artifact bundled. Future addition.

## v2.0.0 — Systemic Verdure (deprecated)

The original inline OpenOps skill. Navy canvas, Open Sans + Roboto, light + dark modes, no bundled assets.

**Status:** Replaced by v3.0.0. Uninstall before installing v3.

---

*Versioning follows semver. Breaking changes bump the major. Token-value updates bump the patch. New components or examples bump the minor.*
