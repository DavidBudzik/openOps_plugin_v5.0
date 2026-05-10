# OpenOps Layout System — The Fibonacci Grid

**Status:** Procedural reference for collateral, slides, and social. Not a product-UI grid.

This file defines a **deterministic layout grammar** for OpenOps brand materials. Every block on every poster, slide, banner, and social post is sized from the Fibonacci sequence — `1, 2, 3, 5, 8, 13, 21` — on a single base unit (`1u`) derived from the canvas itself. The result: a layout looks composed before content is written, because the proportions are fixed in advance.

This system **complements** `design.md` — it does not replace it. Tokens, typography, surface treatments, and anti-patterns continue to live in `design.md`. This file decides *where things go and how big they are*. `design.md` decides *what they look like*.

> **When to use it:** any collateral output — slide cover, slide content, LinkedIn banner, social square or portrait, case-study cover, Zoom background, event poster. Use whenever a layout has one hero element, one headline, and one or two supporting elements that need to compose without fighting.
>
> **When NOT to use it:** product UI panels, dashboards, dense data tables, body-text-heavy reading pages. Those stay on the 4-px grid in `design.md` §5.

---

## 1. The principle

The eye reads proportion before pixels. When every block on a page is a Fibonacci multiple of the same base unit, blocks pair into golden-ratio neighbours automatically — `8` next to `5`, `13` next to `8`, `5` next to `3`. There is no nudging by `4px`, no debate over "is this too big." The next number tells you.

Forbidden block sizes: **`4`, `6`, `7`, `9`, `10`, `11`, `12`** units. Allowed: **`1`, `2`, `3`, `5`, `8`, `13`, `21`**.

---

## 2. The base-unit formula

Compute `1u` once per canvas, then size every block as a Fibonacci multiple of it.

```
short_side = min(width, height)
ratio      = max(width, height) / short_side
div        = (ratio > 3) ? 8 : 13          // ultra-wide banners get 8 rows; everything else gets 13
1u_raw     = short_side / div
1u         = floor(1u_raw / 4) * 4         // snap DOWN to the OpenOps 4-px grid
margin     = short_side - (1u * div)       // residual; split as gutters or safety zone
```

Two coexisting constraints make this work:

1. **Fibonacci** governs proportions between blocks.
2. **Snap-to-4** keeps `1u` on the OpenOps 4-px baseline (`design.md` §5), so all type sizes, paddings, and component dimensions remain on-grid.

`floor` (not `round`) so the 13-row grid always fits inside the canvas. The residual `margin` is split as symmetric gutters or used as a safety zone in one corner — never collapsed onto a block.

---

## 3. Locked-in canvas table

These are the seven canvases the OpenOps plugin currently produces. Use the values below directly; do not recompute unless authoring a new canvas size.

| Canvas | Dimensions | div | `1u` | Grid (cols × rows in `u`) | x-slack | y-slack |
|---|---|---:|---:|---|---:|---:|
| Social square | 1080 × 1080 | 13 | 80 | 13 × 13 | 40 | 40 |
| Social portrait | 1080 × 1350 | 13 | 80 | 13 × 16 | 40 | 70 |
| Slide 16:9 (cover or content) | 1920 × 1080 | 13 | 80 | 23 × 13 | 80 | 40 |
| LinkedIn banner | 1584 × 396 | 8 | 48 | 33 × 8 | 0 | 12 |
| Case-study cover | 2400 × 1600 | 13 | 120 | 19 × 13 | 120 | 40 |
| Zoom background | 1920 × 1080 | 13 | 80 | 23 × 13 | 80 | 40 |
| Event poster (vertical) | 1080 × 1920 | 13 | 80 | 13 × 23 | 40 | 80 |

**Slack handling:**
- Social square / portrait / poster / case-study cover: split slack as symmetric gutters on the long side, half on the short side.
- Slide 16:9 / Zoom: keep the 80-px x-slack on the right edge as a single safety zone (never let blocks bleed into it).
- LinkedIn banner: 12-px y-slack lives at the bottom; the canvas is treated as full-bleed top, 12-px floor.

Anything outside this table is a new canvas — recompute via §2 before touching it.

---

## 4. Pattern library

A **pattern** is a named arrangement of Fibonacci blocks that tiles the grid completely. Each pattern declares: the canvas it lives on, the count and size of its blocks, the slot role of each block, and the legal content that goes in each slot. Patterns are the atomic unit of layout — Claude **picks one named pattern** at generation time, not a fresh composition.

### 4.0 Logo placement (system-wide)

The logo position is **fixed across every pattern** in §4.1–§4.6 unless a pattern explicitly opts out. Do not invent per-pattern logo placements.

**The rule:**

```
anchor    = top-left
position  = (1u, 1u) from canvas top-left corner
height    = floor((0.45 × 1u) / 4) × 4   # snap-to-4 px, height-only sizing
width     = auto                          # never set width directly
safe_zone = 5u × 2u rectangle at canvas top-left
            (underlying block content must keep critical
             content — text, faces, focal points — out of this rectangle)
required  = true unless pattern.logo_opt_out is set
```

**Computed values per canvas:**

| Canvas | `1u` | Logo height | Logo position | Safe zone |
|---|---:|---:|---|---:|
| Square 1080 × 1080 | 80 | 36 px | (80, 80) | 400 × 160 |
| Portrait 1080 × 1350 | 80 | 36 px | (80, 80) | 400 × 160 |
| Slide 16:9 1920 × 1080 | 80 | 36 px | (80, 80) | 400 × 160 |
| Banner 1584 × 396 | 48 | 20 px | (48, 48) | 240 × 72 |
| Case-study cover 2400 × 1600 | 120 | 52 px | (120, 120) | 600 × 240 |
| Vertical poster 1080 × 1920 | 80 | 36 px | (80, 80) | 400 × 160 |

**Overlay behaviour.** The logo always overlays whatever block is at the canvas top-left. If that block is a HERO photo, the photo's focal point lives outside the safe zone. If it is a HEADLINE block, the display string starts after the safe-zone bottom edge (text-top ≥ `2u`). The logo never displaces a block — only its content respects the safe zone.

**Pattern-level opt-outs.** A pattern declares an opt-out by setting `"logo_opt_out": true` in its spec, paired with an explicit alternate placement. Currently:

- **`PATTERN-ZOOM`** — opts out. Logo lives at `(18u, 8u)` bottom-right (the canvas is for video calls; a top-left logo competes with the speaker).

All other patterns inherit the default top-left rule. When adding a new pattern under Tier 3 of §7 (variation tiers), the default applies unless an explicit opt-out is documented in the new pattern's spec.

**Logo file selection.** Use the `inline_white` variant on dark canvases, `inline` on light. Never recolor inline. Never apply shadow, glow, rotation, or any filter. Width is always `auto`.

### 4.0.5 RAIL retired (v4.3.0)

The RAIL slot — the 1u/2u solid accent column — is **retired** as of v4.3.0. Every pattern in §4.1–§4.6 below that previously declared a RAIL block now reads RAIL as **BREATH**. The geometry is unchanged: the 1u or 2u column still exists at the same coordinates and tiles the grid the same way. What changes is the slot role — the block is now empty (pure canvas or atmospheric gradient showing through) instead of carrying a solid colored fill.

Why retired: visually heavy, repeats the deprecated 4-px lime→teal accent line under a different name, and competes with the "one accent moment" rule (§6 rule 5) when paired with stat-color or eyebrow-color accents.

Where the accent moment goes instead: a single eyebrow word in `#aaff00`, one stat number, one in-headline accent word, or the gradient field of an atmospheric background (per §4.0.6 below).

**Migration:** patterns reading `"slot": "RAIL"` in their JSON spec should be re-read as `"slot": "BREATH"`. The §6 validation checklist treats RAIL as an alias for BREATH for backward compatibility — existing v4.2 outputs do not need to be regenerated.

**Rebalance after RAIL removal.** When a RAIL was a vertical column on the canvas right edge (PATTERN-SLIDE-COVER, -CONTENT, -QUOTE, -DIVIDER) AND it sat next to the canvas right safety zone, removing the colored fill leaves a visible empty band of `RAIL_width + safety_zone` px on the right (e.g., 160 + 80 = 240 px on slide canvases). To keep the layout feeling anchored:

- **Extend HEADLINE strips to span the full grid width.** PATTERN-SLIDE-CONTENT's HEADLINE goes from 21u → 23u. PATTERN-SLIDE-QUOTE's HEADLINE goes from 21u → 23u (and ATTRIBUTION row likewise). The bottom row's right BREATH is now only as tall as the bottom blocks (e.g., 2u × 8u, not 2u × 13u) — a smaller, lower-weight empty band.
- **Make BREATH content-aware** when the brief allows. The 2u column at the right edge can carry small meta — page number, source, date — turning empty space into a quiet meta column. This is the same pattern PATTERN-SLIDE-STATS-4 uses for its 3u MARK column.
- **For atmospheric backgrounds** (Mode 2 default per §4.0.6), prefer bg images whose visual interest sits on the right side under text-on-left layouts: `bg-05.jpg` (cyan wash right) for content slides; `bg-07.jpg` (subtle lime glow right) for quotes. The directional dark overlay attenuates the LEFT side for text legibility, so the visible bg artwork should be on the RIGHT.

This keeps the geometry strictly Fibonacci-compliant — block widths still ∈ {2, 3, 5, 8, 13, 21} — while redistributing visual weight away from the now-empty right column.

### 4.0.6 Atmospheric background — default for slide canvas (v4.3.0)

Slide-family patterns (PATTERN-SLIDE-COVER, -CONTENT, -STATS, -STATS-4, -QUOTE, -DIVIDER) now default to **Mode 2 (atmospheric background)** rather than solid `#0f0f14`. The default selection mapping:

| Slide pattern | Default background | Tone |
|---|---|---|
| PATTERN-SLIDE-COVER | `assets/backgrounds/bg-01.jpg` | Lime–teal sweep, lime-dominant |
| PATTERN-SLIDE-CONTENT | `assets/backgrounds/bg-05.jpg` | Lime flare left, cyan wash right |
| PATTERN-SLIDE-STATS / -STATS-4 | `assets/backgrounds/bg-03.jpg` | Lime top-glow → teal lower half |
| PATTERN-SLIDE-QUOTE | `assets/backgrounds/bg-07.jpg` | Subdued navy, executive |
| PATTERN-SLIDE-DIVIDER | `assets/backgrounds/bg-06.jpg` | Lime mesh, warmer |
| PATTERN-ZOOM | (no change — uses `zoom-bg.png` per spec) | — |

Every slide-family canvas applies the directional dark overlay from `design.md` §15 — `linear-gradient(90deg, rgba(15,15,20,0.88) 0%, rgba(15,15,20,0.55) 45%, rgba(15,15,20,0.10) 100%)` for content slides where text lives left, or `rgba(15,15,20, 0.84)` solid for quote slides.

To opt out and use a solid `#0f0f14` canvas, declare `"bg_opt_out": true` in the pattern instance — useful for highly text-dense slides where atmospheric gradient would compete with reading copy.

Square (PATTERN-SQ-*), portrait (PATTERN-PORT-*), banner (PATTERN-BANNER-*), and case-study cover (PATTERN-COVER-*) canvases retain solid `#0f0f14` as default — atmospheric bg is opt-in for those families.

Slot roles, used everywhere below:

- **HERO** — the dominant element. A photo, product UI crop, chart/data visual, approved pattern field, or a single display word. Always corner-anchored, never centred.
- **HEADLINE** — Satoshi display string. 1–4 lines. Sized to fit the block; never crosses a grid line.
- **CAPTION** — Inter body. Up to 4 lines. Eyebrow + body + meta.
- **DETAIL** — A stat, a quote, a small visual mark, a logo, a price, a number with label.
- **ICON** — A single icon from the bundled icon library (`assets/icons/svg/ic-*.svg`). Sized as `floor((0.6 × 1u) / 4) × 4` px (so 48 px on slide/square/portrait/poster, 28 px on banner, 72 px on case-study cover). Lives at the top of cards, above the headline or stat. Color: inherits from parent or applies `filter: brightness(0) invert(1)` for white-on-dark, no recolor beyond that. Replaces decorative bullets, partner-card arrows, and category markers. **Never overlay an icon over the logo's `5u × 2u` safe zone.** ICON is an additive slot — it lives inside other slots (DETAIL, STAT, CAPTION) rather than consuming its own block.
- **BREATH** — Empty. Pure canvas, brand-green tile, brand-cyan fill, or atmospheric gradient showing through. Required: every pattern has at least one BREATH block. **Inherits former RAIL coordinates** in patterns that declared a RAIL slot prior to v4.3.0.
- **MARK** — The OpenOps wordmark or icon mark. `height` only. Lives in a corner. May occupy its own block, or be overlaid on a BREATH block (when overlaid, MARK is positioned within the BREATH block — it does not consume grid cells).
- **RAIL** — *Retired in v4.3.0.* See §4.0.5. Read as BREATH for backward compatibility.

Block specs are written `<width>u × <height>u`.

### 4.1 Square (13 × 13) — `social square`, `case-study tile`

| Pattern | Blocks | Layout |
|---|---|---|
| **PATTERN-SQ-A "L-Frame"** | 4 | `8×8` HERO top-left · `5×8` HEADLINE top-right · `8×5` CAPTION bottom-left · `5×5` BREATH bottom-right |
| **PATTERN-SQ-B "Stack-and-Strip"** | 3 | `13×8` HERO top-bleed · `8×5` CAPTION bottom-left · `5×5` DETAIL bottom-right · MARK overlaid in DETAIL |
| **PATTERN-SQ-C "Portrait-in-Square"** | 4 | `8×13` HERO left-full-height · `5×5` HEADLINE top-right · `5×5` DETAIL mid-right · `5×3` CAPTION bottom-right (5+5+3=13 right column) |
| **PATTERN-SQ-D "Quote-Hero"** | 3 | `13×8` HEADLINE top (inverted-priority — display quote IS the hero) · `8×5` MARK + meta bottom-left · `5×5` BREATH bottom-right |
| **PATTERN-SQ-E "Triple-Stat"** | 5 | `13×3` HEADLINE strip top · `5×8` STAT-1 · `5×8` STAT-2 · `3×8` STAT-3 (+MARK) · `13×2` FOOTER-meta strip bottom (3+8+2=13 height; 5+5+3=13 width) |
| **PATTERN-SQ-F "Vertical-List"** | 3 | `13×3` HEADLINE strip top · `13×8` LIST block (4 list rows of 2u each, Fibonacci-internal) · `13×2` FOOTER-meta strip bottom (3+8+2=13) |

### 4.2 Portrait (13 × 16) — `social portrait`

| Pattern | Blocks | Layout |
|---|---|---|
| **PATTERN-PORT-A "Editorial Top"** | 5 | `13×8` HERO top-bleed · `8×5` HEADLINE mid-left · `5×5` DETAIL mid-right · `8×3` CAPTION bottom-left · `5×3` MARK bottom-right (8+5+3=16) |
| **PATTERN-PORT-B "Hero-Strip"** | 3 | `13×13` HERO top · `8×3` CAPTION bottom-left · `5×3` MARK bottom-right (13+3=16) |
| **PATTERN-PORT-C "Stat-Stack"** | 4 | `13×5` HEADLINE top · `13×8` STAT block (huge number, lime) middle · `8×3` CAPTION + `5×3` MARK bottom (5+8+3=16) |

### 4.3 Slide 16:9 (23 × 13) — `slide cover`, `slide content`, `Zoom bg`

The 23-wide grid factors as `13 + 8 + 2`, `21 + 2`, or `8 + 13 + 2` — always with a 2u safety column or rail.

| Pattern | Blocks | Layout |
|---|---|---|
| **PATTERN-SLIDE-PANEL "Headline-Above-Panel"** ⭐ default | 3 outer + 5 inner variants | `21×5` HEADLINE strip top · `21×8` PANEL bottom (translucent, internally subdivided per variant A–E) · `2×13` RAIL right (chrome — small mark + vertical brand text + page number). See §4.3.1 for the 5 PANEL sub-grids. |
| **PATTERN-SLIDE-COVER "Atmosphere Hero"** | 1 | `23×13` full-bleed atmospheric background (no panel) · eyebrow + display headline + subtitle anchored left, vertically loose · last word of headline in lime as the green moment. Header chrome (logo top-left + version meta top-right) overlays without its own block. |
| **PATTERN-SLIDE-CONTENT "Two-Column" (legacy)** | 4 | `21×5` HEADLINE strip top · `8×8` LEFT-CONTENT (text or stat) · `13×8` RIGHT-CONTENT (chart, list, or visual) · `2×13` MARK rail right (5+8=13 height; 8+13+2=23 width). Cards-on-canvas — opt-in for technical/internal decks. |
| **PATTERN-SLIDE-STATS "Three-Up"** | 5 | `23×5` HEADLINE top · `8×8` STAT-1 · `8×8` STAT-2 · `5×8` STAT-3 · `2×8` BREATH (5+8=13; 8+8+5+2=23) |
| **PATTERN-SLIDE-STATS-4 "Four-Up"** | 6 | `23×5` HEADLINE top · `1×8` BREATH-left (alignment) · `5×8` STAT-1 · `5×8` STAT-2 · `5×8` STAT-3 · `5×8` STAT-4 · `2×8` BREATH-right (5+8=13 height; 1+5+5+5+5+2=23 width). The `1×8` BREATH-left is **non-negotiable** — it makes the card row align with the headline-content left edge (logo + headline both live at x=1u). Source / page meta lives in a small block above the cards row with 24-px gap, NOT in a right column. Card corners are square (no radius). Use when content has exactly four stats — never reduce to three to fit. |
| **PATTERN-SLIDE-QUOTE "Pull-Quote"** | 3 | `21×8` HEADLINE block (display quote) · `2×13` RAIL · `21×5` ATTRIBUTION + MARK bottom |
| **PATTERN-SLIDE-DIVIDER "Section-Open"** | 3 | `13×13` HEADLINE left (single word, gradient) · `8×13` BREATH right · `2×13` MARK rail |
| **PATTERN-ZOOM "Quiet-Mark"** | 1 + mark | `23×13` BREATH (solid `#0f0f14` or `bg-07.jpg` with overlay) · MARK at `5×3` positioned 2u from right + 2u from bottom |

### 4.3.1 PATTERN-SLIDE-PANEL sub-grids (the 5 panel variants)

The PANEL block (21×8 = 1680×640 px) is always internally split **8u + 13u** horizontally — a 640-px LEFT-STAT container and a 1040-px RIGHT-CONTENT container, separated by a 1-px gap (visible as a divider). The RIGHT-CONTENT block then sub-divides per variant:

| Sub-grid | Use | RIGHT-CONTENT layout |
|---|---|---|
| **A "4-Quadrant"** | "Challenge & Opportunity" — 4 numbered points | 2×2 grid (each cell ~520×320 with 1-px gap dividers). Each cell: `<num lime> <H3 title>` header + `<H5 medium body>`. |
| **B "2-Stat + Summary"** | "Where the $X comes from" — two numeric sources adding to the hero | Top row: 2 columns side-by-side (each cell holds `<H1 stat> <eyebrow cyan> <H3 title> <H5 body>`). Bottom row: spans full width, summary line — `<eyebrow "total" cyan>` left, `<eyebrow "year" cyan> <H3 stat>` right. |
| **C "Waterfall + Included"** | "Year 1 — pricing breakdown" | Top zone (~75% height): single cell with cyan eyebrow + waterfall list. Header row (border-bottom 1px): `<H5 label> <H3 amount>`. Discount rows (`gap: 4px`, `py: 4`): `<Inter Medium 18 muted label> <Inter Medium 18 muted value>`. Footer row (border-top 1px, `pt: 16`): `<H5 "Year 1 net"> <H3 final amount>`. Bottom zone (~25% height): 4 cells in a row — `<eyebrow "INCLUDED" cyan>` (col 1, w=98 right-aligned) + 3 inclusion cells each with `<Large/Medium 20 white title>` + `<Medium/Medium 18 muted body>`. |
| **D "2-Row · 2-Col Stat"** | "ROI" — break-even stat + secondary stat | 2 vertical rows (each 50% height, 1-px gap). Each row: 2 columns (~33% / ~67%, 1-px gap). Left col: `<H1-or-stat number white>` + `<eyebrow cyan>`. Right col: `<H4 bold headline>` + `<Medium/Medium 18 muted body>`. |
| **E "Actions + CTA"** | "Next steps" — 3 sequenced actions + CTA card | LEFT-STAT becomes a 3-row stack of action cells (instead of the usual single hero stat). Each action cell: `<num lime 32px> <H3 title white>` + `<Large/Medium 20 muted body>`. RIGHT-CONTENT splits vertically: top zone (~60% height) holds a hero CTA card — `<lime tag chip> <H2 line 1> <H2 line 2> <H4 body>`. Bottom zone (~40% height) is two horizontal sections: a 3-column stat row (`<H3 stat> <Medium/Medium 18 muted label>` per col), and a CTA action row — `<lime button>` + `<email cyan eyebrow right-aligned>`. |

#### Universal pixel measurements (PATTERN-SLIDE-PANEL)

| Region | Pixel position | Pixel size | Notes |
|---|---|---|---|
| Frame | (0, 0) | 1920 × 1080 | Full slide |
| Atmospheric bg layer | (0, 0) | 1920 × 1080 | `OpenOps-BG-01.jpg`, full-bleed under everything |
| HEADLINE 23×5 | (0, 0) | 1766 × 421 | Solid `#0f0f14` · padding `64 80`, content gap `24-44` |
| LEFT-STAT 8×8 | (0, 421) | 720 × 576 | Translucent. Padding varies (slide 02: `40 32 32 72`; slide 04: `40 72 32 72`) |
| RIGHT-CONTENT 13×8 | (720, 421) | 1046 × 576 | Translucent — 1-px gap from LEFT-STAT exposes the divider |
| RAIL 2×13 (chrome) | (1766, 0) | 154 × 1080 | Padding `60 24 78 24`, holds icon mark + vertical brand text + page number |

The Figma frames use 1766 + 154 = 1920 instead of pure Fibonacci 22u + 2u. The 6-px slack is acceptable — keep it on the right rail rather than the panel.

#### Header chrome inside HEADLINE 23×5

```
┌────────────────────────────────────────────────────────────────────┐
│ [openops_logo · 157×42]              v.1 · April 2026 · meta cool  │  ← 64-px gap from top
│                                                                    │
│ {Slide title — Satoshi Bold 72/1.1 white}                          │  ← gap 24 (with subtitle) or 44 (no subtitle)
│ {Optional subtitle — Satoshi Medium 24/1.4 white, max-w 800px}     │
└────────────────────────────────────────────────────────────────────┘
```

Logo: full wordmark (`openOps_logo_inline_white.svg` rendered at h=42px). Right side has a "Version meta" slot — Inter Semi Bold 20/1.5, color `#8892a4` (cool-grey). When a partner logo is enabled, it sits **between** the version meta and the right edge: `[meta] [partner-mark height: 42]`, with 24-px gap.

#### Right rail (RAIL 2×13)

```
┌────────┐   pt-60
│  ▲     │   icon mark — height 42, no wordmark
│        │
│        │   gap-62
│   o    │
│   p    │
│   e    │   vertical text (writing-mode: vertical-rl, rotate -90deg)
│   n    │   "openops · {client}" — Satoshi Medium 24/1.4 white
│   o    │
│   p    │
│   s    │   gap-62
│        │
│   06   │   page number — Inter Medium 44/52 lime tracking 1.98px uppercase
│   /06  │   total — Inter Medium 14/1.4 cool-grey #8892a4
└────────┘   pb-78
```

#### Anti-patterns specific to PATTERN-SLIDE-PANEL

- Don't add individual borders or shadows to panel cells — the gap-as-divider is the structure.
- Don't put a glow inside or behind a panel cell — the atmospheric background already provides depth.
- Don't put more than one lime moment inside the panel. The hero stat (LEFT-STAT) is the lime; everything else inside the panel is white or muted. The page number in the RAIL can also be lime; that's a separate green-moment slot.
- Don't use the eyebrow as a lime element when the panel has a lime stat — use cyan eyebrows on PATTERN-SLIDE-PANEL slides.
- Don't reduce the right rail below 2u (160 px). It contains 3 elements (mark, vertical text, page number) and breaks visually below this width.
- Don't break the conceptual 23×5 + 21×8 + 2×13 = full grid. The chrome rail is part of the grid even though visually it overlays.

### 4.4 Banner 4:1 (33 × 8) — `LinkedIn banner`

The 33-wide grid factors as `21 + 8 + 3 + 1` or `13 + 13 + 5 + 2`.

| Pattern | Blocks | Layout |
|---|---|---|
| **PATTERN-BANNER-A "Photo-Headline-Mark"** | 4 | `21×8` HERO visual field left · `8×8` HEADLINE mid · `3×8` MARK + meta right · `1×8` RAIL right edge (21+8+3+1 = 33) |
| **PATTERN-BANNER-B "Three-Strip"** | 4 | `13×8` HERO · `13×8` HEADLINE · `5×8` MARK · `2×8` BREATH (13+13+5+2 = 33) |
| **PATTERN-BANNER-C "Wordmark-Heavy"** | 4 | `21×8` HEADLINE display string · `8×8` MARK box · `3×8` meta · `1×8` RAIL (21+8+3+1 = 33) |

### 4.5 Vertical poster (13 × 23) — `event poster`

The 23-tall grid factors as `13 + 8 + 2` or `8 + 13 + 2`.

| Pattern | Blocks | Layout |
|---|---|---|
| **PATTERN-POSTER-A "Vertical Billboard"** | 4 | `13×13` HERO top · `8×8` HEADLINE mid-left · `5×8` DETAIL mid-right · `13×2` MARK + meta footer (13+8+2=23) |
| **PATTERN-POSTER-B "Stat-Centred"** | 3 | `13×8` HEADLINE top · `13×13` STAT block (huge lime number) middle · `13×2` MARK footer (8+13+2=23) |

### 4.6 Case-study cover (19 × 13) — `2400 × 1600`

The 19-wide grid factors as `13 + 5 + 1`.

| Pattern | Blocks | Layout |
|---|---|---|
| **PATTERN-COVER-A "Editorial Hero"** | 4 | `13×13` HERO photo full-height-left · `5×8` HEADLINE top-right · `5×5` DETAIL (project meta) bottom-right · `1×13` RAIL right edge |
| **PATTERN-COVER-B "Headline-First"** | 4 | `13×8` HEADLINE top-left · `13×5` CAPTION bottom-left · `5×13` HERO right-full-height · `1×13` RAIL right edge (8+5=13 left col) |

---

## 5. Generation procedure (Claude follows this exactly)

When asked to produce an OpenOps collateral output, Claude executes the following five steps in order. Do not skip steps. Do not improvise blocks outside the pattern library.

### Step 1 — Detect the canvas

Determine `(width, height)` from the user's request or task reference. Look up the row in §3 to read `1u`, the grid in `u`, and the slack handling. If the canvas is not in §3, compute via §2 and add the new row to a working note before continuing.

### Step 2 — Pick a named pattern

From §4, pick exactly one pattern that matches the canvas family. Use these defaults when the brief is silent:

| Brief signal | Default pattern |
|---|---|
| Social square + product/feature post | `PATTERN-SQ-A` |
| Social square + quote / testimonial | `PATTERN-SQ-D` |
| Social square + 3-stat row | `PATTERN-SQ-E` |
| Social square + numbered list | `PATTERN-SQ-F` |
| Social portrait + announcement | `PATTERN-PORT-A` |
| Social portrait + single-stat / data | `PATTERN-PORT-C` |
| Slide cover (deck opener) | `PATTERN-SLIDE-COVER` (atmosphere hero) |
| **Slide content (default — sales / customer / commercial)** | **`PATTERN-SLIDE-PANEL`** (one of sub-grids A–E based on content shape — see §4.3.1) |
| Slide content (two-column, technical / internal / cards-on-canvas) | `PATTERN-SLIDE-CONTENT` |
| Slide content (3 stats) | `PATTERN-SLIDE-STATS` |
| Slide content (4 stats) | `PATTERN-SLIDE-STATS-4` |
| Slide quote / testimonial | `PATTERN-SLIDE-QUOTE` |
| Slide divider / section open | `PATTERN-SLIDE-DIVIDER` |
| LinkedIn banner | `PATTERN-BANNER-A` |
| Case-study cover (photo-led) | `PATTERN-COVER-A` |
| Case-study cover (headline-led) | `PATTERN-COVER-B` |
| Zoom background | `PATTERN-ZOOM` |
| Event poster | `PATTERN-POSTER-A` |

If the user asks for a layout the default does not fit, pick a sibling from the same canvas family — never invent a new arrangement on the fly.

### Step 3 — Compute pixel coordinates

For each block in the chosen pattern, multiply width and height in `u` by `1u` from §3. Snap the block's top-left corner to the grid (also a multiple of `1u`). Record the absolute `(x, y, w, h)` of every block before drawing.

### Step 4 — Assign content to slots

Slot the user's input into the pattern's slot roles. **Each slot is a strict role; do not let content from one slot bleed into another.**

Type sizing inside blocks (always inside the block, never crossing a grid line). **Updated in v4.3.0** — body baseline raised from 16 px to 24 px; sub-copy from 17 to 28; small body from 14 to 18. Display sizes unchanged. The new minimums make body text read as primary content rather than supporting label.

| Slot height | Allowed Satoshi display sizes | Allowed Inter body sizes (v4.3) |
|---:|---|---|
| 13u | Display 64–96 / Page headline 56 | Body 24 / sub-copy 28 |
| 8u | Display 48–72 / Section heading 32 | Body 24, Large label 20 |
| 5u | Section heading 32 / Large label 20 | Body 18–22, Small 14 |
| 3u | Large label 20 / Small medium 14 | Small 14–16, XSmall 12 |
| 2u | XSmall 12 / Tagline 14 | Tagline 14, XSmall 12 |
| 1u | Tracked metadata 10–11 | Tracked metadata 10–11 |

**Body-copy line-height** — 1.55 (was 1.6) at the larger sizes. Tighter line-height keeps reading rhythm at 24 px from looking sparse.

**Sub-copy max width** — 32 ch at body 28, 38 ch at body 24, 50 ch at body 18. Wider canvases (slide, cover) accommodate the wider copy comfortably; portrait and square may need to step body down to 18-22.

If a headline does not fit at the largest allowed size for its block height, **rewrite the headline shorter** before reducing type size — long copy is the bug, not the size.

### Step 5 — Validate

Run §6 before exporting. Any failure → fix and re-validate.

---

## 6. Validation checklist

Run this before saving or exporting any layout:

1. **Fibonacci-only blocks.** Every block dimension is in `{1, 2, 3, 5, 8, 13, 21}` units. No `4`, `6`, `7`, `9`, `10`.
2. **Blocks tile the grid.** Sum of block widths along each row = grid width in `u`. Sum of block heights along each column = grid height in `u`. No gaps, no overlaps.
3. **Hero in a corner.** HERO block is anchored to top-left, top-right, bottom-left, or bottom-right — never centred.
4. **One BREATH block.** At least one block is empty: solid `#0f0f14`, solid `#aaff00`, or a single MARK only.
5. **One green moment.** `#aaff00` appears in exactly one block — as fill, as a single display word, or as a MARK accent. Two green moments = the accent is no longer accenting (`design.md` §3 + §14).
6. **Type stays in its block.** No headline, caption, or label crosses a grid line. If it does, rewrite shorter or step type down to the next Fibonacci-allowed size for that block height (§5 step 4 table).
7. **Logo by `height` only.** No width-based sizing, no recolor, no rotation, no shadow (`design.md` §0).
8. **Anti-pattern sweep.** Confirm no items from `design.md` §14 — gradient text on body copy, side-stripe borders >1px as decoration, identical card grids, nested cards, glow under small text, and any pictogram use.
9. **Background-mode reconciliation.** If using a `bg-*.jpg` from `design.md` §15, confirm the directional dark overlay is applied, the 4-px lime→teal accent bar is **omitted**, and no pictogram/decorative asset cluster is added.
10. **No mirror, no centre fallback.** The composition is asymmetric. If the layout looks symmetric, you've drifted — re-pick a pattern.

---

## 7. Anti-patterns specific to this layout system

These are *in addition to* `design.md` §14. They apply only when authoring layouts under this system.

- **Don't introduce non-Fibonacci block sizes** — even "just this once" for a 4u or 6u block. The whole proportional logic collapses.
- **Don't centre the hero.** This system is asymmetric on purpose. Centre alignment is reserved for `PATTERN-SQ-D` quote layouts where the quote IS the hero.
- **Don't mirror the layout left/right or top/bottom.** Reflections cancel the Fibonacci tension.
- **Don't fill every block.** BREATH is non-negotiable. If your brief has 5 things to say, you need a different pattern, not a denser one.
- **Don't use two large blocks (`13` or `21`) as the same role.** One hero, one breathing moment — not two heros competing.
- **Don't override slot roles.** A CAPTION block is for body type and meta. If you put a hero photo in a CAPTION slot, the proportional logic still works visually but the content hierarchy breaks.
- **Don't reach for this system for product UI.** Product UI uses the 4-px grid in `design.md` §5 with cards on the radius scale. This system is hierarchy-first; product UI is information-density-first. They are different problems.
- **Don't combine more than one pattern in a single canvas.** A slide cover is one pattern. A slide content layout is a different pattern. They are not stackable.

---

## 8. Glossary

- **Canvas** — the page or artboard. One of the seven sizes in §3.
- **Grid** — the matrix of `u`-sized cells the canvas is divided into.
- **`1u`** — the base unit, in pixels, computed in §2 and looked up in §3.
- **Block** — a rectangle of Fibonacci `u` dimensions. The atom of layout.
- **Pattern** — a named, complete tiling of the grid by blocks (§4).
- **Slot** — a block's content role: HERO, HEADLINE, CAPTION, DETAIL, BREATH, MARK, RAIL.
- **BREATH** — an intentionally empty block.
- **Slack** — leftover canvas pixels after the grid tiles, used as gutter or safety zone.

---

## 10. Balance rules — supplementary validation

The §6 checklist tests *geometry*. These rules test *composition*. Every rule is measurable. An agent that applies them as a second pass after §6 will catch the failure modes that pure tile-checking misses.

### 10.1 Card-row baseline alignment

When 2 or more cards share a row, every card's internal element y-positions must align across all cards in the row. Use `flex-direction: column; justify-content: flex-start; gap: <fixed>` — never `space-between`.

**Test:** for each card in a row, measure the y-coordinate of (icon-top, number-top, label-top, title-top, body-top). All cards in the row must produce the same set of y-values within ±2 px.

**Why:** `space-between` distributes content from top AND bottom, so different body lengths push the bottom cluster's y-position to different heights across cards. The row reads disaligned even though geometry is identical.

### 10.2 Edge-balance for empty BREATH columns

Any BREATH block ≥ 2u wide that sits on a canvas edge (left, right, top, or bottom) requires a counter-weight on the opposite edge. Counter-weights, in priority order:

1. Atmospheric gradient (Mode 2) with visible artwork in the BREATH zone — verified by sampling pixel luminance: gradient overlay alpha ≤ 0.40 in that region.
2. Adjacent block extension — the HEADLINE strip extends to absorb the BREATH at the top, leaving only the bottom portion of the BREATH visible. Reduces the dead-zone by the headline height.
3. Ambient meta — page counter, source label, date stamp at the BREATH block's bottom edge in tracked Inter 11–13 px.

**Test:** identify the largest contiguous empty region on the canvas. If its area > 5% of the canvas AND it sits on an edge AND no counter-weight is present on the opposite edge OR adjacent block, the layout fails.

**Why:** RAIL retirement (v4.3) left empty columns where lime fills used to anchor canvases. Without counter-weight, the canvas reads as right-heavy or right-amputated.

### 10.3 Diagonal weight balance

The two visually-heaviest blocks on a canvas must lie on the same diagonal. If the heaviest block is top-left, the second-heaviest is bottom-right (or vice versa). Top-right + bottom-left without a top-left counter-weight is forbidden.

**Test:** rank all blocks by `width × height × content-density` (where content-density = 1.0 for HERO/HEADLINE filled with text or photo, 0.5 for stat-card, 0.2 for BREATH or CAPTION-only). Take the two highest-ranked blocks. Compute their canvas quadrants (top-left, top-right, bottom-left, bottom-right). Pass if they share a diagonal.

**Why:** humans read composition along diagonals. Heavy + heavy on the same diagonal feels stable; heavy on opposite diagonals feels stretched and unbalanced.

### 10.4 Type fill ratio

Every content block (HEADLINE, CAPTION, DETAIL, STAT-*, STEP-*, LIST) must have a type-bbox area / block-area ratio in `[0.20, 0.55]`.

**Test:** for each content block, compute the bounding box of all type rendered inside it (including descenders). Divide by the block's pixel area. Pass if ratio ∈ [0.20, 0.55].

- Below 0.20 = block reads as empty. Add content or step type up.
- Above 0.55 = block reads as cramped. Reduce content or step type down.
- BREATH and MARK blocks are exempt (they don't carry type by definition).

**Why:** content density is the difference between a slide that breathes and a slide that suffocates. A 13×8 block with 30 px of body text in the corner fails 10.4 and reads as a misuse of canvas. A 5×5 block with 6 lines of 14 px body text fails the upper bound and reads as cramped.

### 10.5 One accent moment per canvas

Brand green (`#aaff00`) appears in exactly one element per canvas. Cyan (`#58c8b2`) and white may support but do not count as accents.

**Allowed lime-bearing elements (pick exactly one):**
- (a) eyebrow text color
- (b) one display word
- (c) one stat number
- (d) one icon (filtered to lime)
- (e) one block fill (BREATH or CAPTION as accent surface)

**Test:** find every element whose computed color is `#aaff00`. Count distinct *element groups* (one headline counts as one even if multiple words are lime; one icon group counts as one). Pass if count = 1.

**Why:** the rule already exists in §6 row 5. Restated here for the audit pass — the most common violation across the project's 5-slide test deck was 2+ lime moments per slide.

### 10.7 Headline-anchor alignment

When a slide contains a row of cards or content blocks below a HEADLINE strip, the row's content must align horizontally to the HEADLINE-content left edge — typically `x = 1u` from canvas (where the logo also lives).

**Test:** measure the x-coordinate of the leftmost content character in the HEADLINE block (typically the eyebrow or display headline). Measure the x-coordinate of the leftmost edge of the leftmost card / block in the content row. They must match within ±4 px.

**Common failure mode:** HEADLINE strip uses `padding-left: 80` (so headline text starts at x=80), but content cards tile from x=0 (flush with canvas edge). The 80-px misalignment reads as a "wrong column" feel — the eye expects the cards to drop down from the headline, but instead they shift left.

**Fix:** insert a `1u × <row-height>` BREATH block at the leftmost position of the content row to absorb the alignment-padding. The card row's first card now starts at x=1u, matching the headline. Adjust the right-side BREATH width to compensate (e.g., `5+5+5+5+3 = 23` → `1+5+5+5+5+2 = 23`).

**Why:** vertical alignment between the slide's anchor (logo at x=1u) and the content row creates a single dominant left edge. Without it, a slide reads as two competing left edges, which the eye registers as visual disorder even when it can't articulate why.

### 10.8 Card corner radius

Glass cards and content blocks render with **square corners** by default (`border-radius: 0`). Rounded corners are reserved for floating UI surfaces (modals, popovers, buttons) — see `design.md` §6 for the radius scale. Cards on slide canvases tile edge-to-edge or with small gaps; rounded corners on tiled cards introduce visual noise and break the geometric rhythm of the Fibonacci grid.

**Test:** every `.blk.s-glass` and `.blk.s-secondary` element has computed `border-radius: 0`. Exceptions: floating-ui elements (modals, dialogs) which are not block-grammar slots.

**Why:** square corners make the grid visible. Rounded corners soften the grid into a card-stack, which is a different design language. Keep slide blocks geometric.

### 10.6 Cross-slide rhythm

Across a deck, the y-baselines for HEADLINE strip top, content row top, and footer top must be constant within ±20 px. Slides feel like a coherent deck, not a sequence of one-off layouts.

**Test:** for each slide in the deck, capture the y-coordinate of:
- HEADLINE strip top edge (HEADLINE at y=20 by default)
- Content row top edge (cards / LEFT / RIGHT / STAT-* at y=420 by default)
- Footer / meta strip baseline (page meta at y ≥ 1000 by default)

All slides in the deck must agree on these three y-values within ±20 px. Cover slides (PATTERN-SLIDE-COVER) are exempt because they have a different vertical rhythm by design.

**Why:** flipping through a deck where every slide's headline starts at a different y is jarring. The rhythm rule aligns the deck visually so the eye anchors to the same horizontal baselines slide-to-slide.

---

### Audit procedure

After §6 passes, run §10 in this order:

1. Card-row baseline (10.1) — visual + measurement
2. Edge-balance (10.2) — geometric check
3. Diagonal weight (10.3) — block-mass ranking
4. Type fill ratio (10.4) — per-block type:area calculation
5. One accent moment (10.5) — color audit
6. Cross-slide rhythm (10.6) — y-baseline comparison across deck

Failures at this layer typically don't require regeneration — they're fixable with content reflow, a pattern swap (Tier 2 of §7), or a small reposition. Regenerate only if multiple rules fail and a sibling pattern fits the brief better.

---

## 9. Versioning

This file is `layout-system v1.0`. It supersedes any earlier ad-hoc Fibonacci references in OpenOps deliverables. When a pattern is added, edited, or removed, bump the minor version and note the change at the top of §4.
