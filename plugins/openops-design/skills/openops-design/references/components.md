# OpenOps Components — Per-Format Recipes

Component-level patterns for every OpenOps deliverable, both **brand collateral** (slides, banners, social, case-study covers) and **web product UI** (landing pages, web case-study pages, navbars, CTA bands, footers, cards). Adapt copy, content, and visual selection per brief, but keep the spec fixed.

Read `design.md` first for tokens, the Satoshi+Inter type scale, and the rules. This file assumes you have those loaded.

For marketing-material generation, also read `../assets/component-map.md`. It maps the reviewed Figma brand-book frames to reusable graphic components: headline systems, paragraph blocks, stat cards, quote blocks, process cards, comparison cards, infographics, pattern families, and animated social components.

> **v4.0 reconciliation note:** Earlier versions split this file (collateral) from `design-figma.md` §4–§5 (web). They are merged here. Tokens, typeface, radius all use the single Figma-canonical values from `design.md`.

---

# Part A — Brand collateral

## A1. LinkedIn Banner — Company Page

**Spec:** 1584 × 396 px. Aspect ratio 4:1.

**Anatomy:**
- Canvas: `#0f0f14`
- Top-left: `openOps_logo_inline_white.svg` at `height: 36px`
- Top-right: tiny tracked metadata (10 px / 700 / 4 px tracking) — e.g. `RECONCILED v4.0`
- Center-left: eyebrow (lime, 10 px, 4 px tracking) + headline (Satoshi 700 / 64 / `-0.5px tracking` / `1.10` line-height) + subtitle (Inter 400 / 17 / `#a8a8aa`)
- Bottom-left: meta (10 px tracked) — e.g. `OPENOPS.COM`
- Bottom-right: optional date or version meta
- Visual field on right half: connected-dot pattern, radial glow, ripple field, product UI crop, chart, or metric block

**The one bioluminescent moment:** the lime eyebrow OR the headline as a Satoshi anchor (pick one).

**Padding:** `48px 80px`.

---

## A2. LinkedIn Banner — Personal Profile

**Spec:** 1584 × 396 px. Same as company page.

**Differences:**
- Logo top-left optional (smaller — 28 px) or omitted entirely if the user prefers their own personal mark
- Eyebrow: name + role (e.g. `DAVID BUDZIK · PRODUCT DESIGN`) instead of company descriptor
- Headline: a positioning line about the person, not the company

---

## A3. LinkedIn / Social Square Post

**Spec:** 1080 × 1080 px.

**Anatomy:**
- Canvas: `#0f0f14`
- Top: logo at `height: 28–36px`, left-aligned with content padding
- Eyebrow under logo (lime, 10 px tracked)
- Hero: Satoshi 700 / 48–56 / `1.10` line-height, max 3 lines, left-aligned
- Optional supporting metric: lime stat callout (Satoshi 700 / 56–80) or single emphasized phrase
- Bottom strip: 1px subtle divider + meta row (`openops.com`, date)
- One visual support: gradient field, connected-dot pattern, data point, product UI crop, or quote/stat card

**Padding:** `64px 56px`.

---

## A4. LinkedIn / Social Landscape Post

**Spec:** 1200 × 628 px.

**Anatomy:**
- Canvas: `#0f0f14`
- Logo top-left
- 60/40 split: hero text on left, single supporting visual (chart / metric / product UI crop / pattern field) on right
- Headline: Satoshi 700 / 44–52 / `1.10` line-height
- Subtitle: Inter 400 / 16 / `#a8a8aa`
- Bottom-left meta

**Padding:** `48px 64px`.

---

## A5. Slide — 16:9 Title / Cover

**Spec:** 1920 × 1080 px.

**Two canvas modes — choose one per deck:**

### Mode 1: Solid dark (default for content-heavy decks)
- Canvas: `#0f0f14`
- 4-px lime→teal accent bar on the left edge
- Optional: connected-dot, ripple, or gradient field bleeding off the right edge
- **The one bioluminescent moment:** lime eyebrow OR a gradient word in the H1

### Mode 2: Atmospheric background (preferred for opening/hero slides)
- Canvas: `background-image: url('assets/backgrounds/bg-01.jpg')` (default) or any bg except `zoom-bg.png`
- Apply directional dark overlay: `linear-gradient(90deg, rgba(15,15,20,0.88) 0%, rgba(15,15,20,0.55) 45%, rgba(15,15,20,0.10) 100%)`
- **Skip the accent bar** — the gradient is the visual anchor
- **Skip extra texture overlays** — the background gradient is the visual anchor
- For a more executive/subdued tone: swap to `bg-07.jpg`
- All text remains white; the overlay ensures AA contrast on the left text zone

**Anatomy (both modes):**
- Logo top-left at `height: 36–48px`
- Cover-hero block left-aligned, vertically centered:
  - Eyebrow (lime, 10 px / 700 / 4 px tracking)
  - H1 (Satoshi 800 / 72–96 / `1.05` line-height)
  - Sub (Inter 400 / 17 / `#a8a8aa`, max 480 px wide)
- Bottom-right: meta (date, confidentiality)

**Padding:** `80px`.

---

## A6. Slide — 16:9 Content

**Spec:** 1920 × 1080 px.

**Two treatments — pick one per deck:**

### Mode 1: PATTERN-SLIDE-PANEL (default — sales / customer / commercial decks)

The plugin-wide default for slide deliverables. Atmospheric background visible deck-wide through translucent panels. See `references/deck-pattern-translucent.md` for the per-slide variants A-E.

**Frame structure:**
- Atmospheric bg layer: `OpenOps-BG-01.jpg` full-bleed — visible across the whole slide
- HEADLINE 23×5 (1766×421): **transparent** — gradient flows through behind the title
- PANEL 21×8 (1766×576): **fixed height 576px**, translucent layered surface — atmosphere visible through cells and gaps
- RAIL 2×13 (154×1080): **transparent** — gradient flows through behind chrome content
- Below panel: ~83 px of gradient breathing room before the slide bottom

**Tokens:**
```css
.oo-slide-panel {
  position: relative;
  width: 1920px; height: 1080px;
  background-image: url('assets/backgrounds/OpenOps-BG-01.jpg');
  background-size: cover;
  display: flex;
}
.oo-slide-panel__main {
  flex: 1;
  display: flex; flex-direction: column;
  height: 1080px;
}
.oo-slide-panel__header {
  background: transparent;          /* gradient breathes through */
  height: 421px;
  padding: 64px 80px;
}
.oo-slide-panel__body {
  flex: 0 0 576px;                  /* fixed height per Figma — leaves 83px below */
  display: flex; gap: 1px;
  background: var(--oo-bg-panel-body);    /* rgba(255,255,255,0.10) — exposed at gaps */
  border-top: 1px solid var(--oo-border-panel);
  border-bottom: 1px solid var(--oo-border-panel);
}
.oo-slide-panel__left-stat,
.oo-slide-panel__right-content > .panel-cell {
  background: var(--oo-bg-panel-cell);    /* rgba(15,17,22,0.62) — dark glass */
}
.oo-slide-panel__rail {
  width: 154px;
  background: transparent;          /* gradient breathes through */
  padding: 60px 24px 78px 24px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: space-between;
}
```

**Header chrome:**
- Top-left: `openOps_logo_inline_white.svg` height 42 px
- Top-right: version meta — Inter SemiBold 20/1.5, `#8892a4`
- Top-right (optional): partner logo from `assets/integration-logos/`, height 42 px, with 24-px gap from version meta

**Right rail chrome:**
- Top: `openOps_logo_icon_white.svg` size 42×42
- Mid: `openops · {client}` — Satoshi Medium 24/1.4 white, vertical-rl rotate -180
- Bottom: page number "02" Inter Medium 44/52 lime + "/06" Inter Medium 14/1.4 cool-grey

**Content sub-grids:** see `references/deck-pattern-translucent.md` for the 5 variants — A (4-quadrant), B (2-stat + summary), C (waterfall + included), D (2-row 2-col stat), E (actions + CTA).

### Mode 2: PATTERN-SLIDE-CONTENT (legacy — technical / internal decks)

The cards-on-canvas pattern. Solid `#0f0f14`, individually bordered cards, mark rail right.

- Logo top-left at `height: 28px` (smaller than cover)
- Section eyebrow + section title at top-left (Satoshi 700 / 32 / `1.20` line-height)
- Content area: 2-column grid (`gap: 32px`), or 4-up stat row, or 3-up feature cards
- Cards use `--oo-bg-secondary` (`#121217`), `15px` radius, `--oo-border-primary` 1 px (`#252529`)
- Card titles: Inter 700 / 18
- Card body: Inter 400 / 14 / `--oo-text-secondary`
- Stat boxes: number Satoshi 700 / 56–72 / lime; label 9–12 px tracked / muted
- Bottom: page number + meta strip

**Padding:** `64px 80px`.

---

## A7. Case-Study Cover — A4 / Letter

**Spec:** 1240 × 1754 px (A4 at 150 DPI) or 1275 × 1650 px (Letter at 150 DPI).

**Anatomy:**
- Canvas: `#0f0f14`, full bleed
- Top-third: logo + eyebrow + project name + client name
- Middle-third: hero headline (Satoshi 700 / 64–72 / `1.10` line-height) + subtitle
- Bottom-third: project metadata grid (2 or 3 columns) — role, date, scope, outcomes
- One supporting visual: product UI crop, data/metric block, client/context photo, or approved pattern field

---

## A8. Email Signature & Zoom Background

`assets/backgrounds/zoom-bg.png` is bundled — use it directly.

`assets/collateral/email-signature.png` is bundled — use it directly. Do not regenerate either asset.

---

# Part B — Web product UI

## B1. Navbar — desktop (1440 × 74)

- Fill: `#0f0f14` (or `--oo-bg-glass-4` over a darker ambient).
- 1-px bottom border `#252529` (`--oo-border-primary`).
- Optional `backdrop-filter: blur(30px)` (`--oo-blur-bg`).
- Left: OpenOps logo (`openOps_logo_inline_white.svg`, height ~28).
- Center / left-of-right: nav links — Inter 500 / 14 / `#a8a8aa` idle, hover/active to `#ffffff` or `#aaff00`.
- Right: primary "Get Started" CTA (small variant — see B5).

## B2. Navbar — tablet/mobile (375 × 76)

Same fills/borders. Logo + hamburger only. Menu opens to a full-width sheet from the top.

## B3. CTA band (1440 × 284)

- Surface: `#0f0f14` or `--oo-bg-glass-4` over the page base.
- Headline: Satoshi 700 / 64 / `1.10` line-height. Sample copy: "See What OpenOps Can Do For You".
- Subhead: Inter 500 / 14 / `1.40` (`Tagline`).
- Primary button — lime fill `#aaff00`, text `#0f0f14`, radius `15px`.
- Often paired below with an 8-px Divider band (dot-line-dot).

## B4. Footer (1440 × 410)

- Surface: `#0f0f14`.
- Multi-column link block on the left, contact / brand block on the right.
- Visible copy includes: `slack.openops.com`, `github.openops.com`, `openops.com`, `contact@openops.com`, `Join us:`.
- URLs render in Inter 400 / 14, `#a8a8aa`.

## B5. Buttons

| Variant | Background | Border | Text | Radius |
|---|---|---|---|---|
| Primary | `#aaff00` | none | `#0f0f14` (`--oo-text-on-accent`) | `15px` |
| Secondary | `#ffffff0a` (`--oo-bg-glass-4`) | `#252529` 1 px | `#ffffff` | `15px` |
| Ghost | transparent | `#252529` 1 px | `#a8a8aa` | `15px` |

Padding: `10px 16px` default, `8px 12px` small, `14px 20px` large. Font: Inter 500 / 14. Transition: `all .2s`.

**No pill buttons.** No `border-radius: 999px`.

## B6. Cards (web product)

```css
.card {
  background: var(--oo-bg-secondary);            /* #121217 */
  border: 1px solid var(--oo-border-primary);    /* #252529 */
  border-radius: var(--oo-radius);               /* 15px */
  padding: 32px;
}
.card:hover {
  background: var(--oo-bg-glass-4);              /* #ffffff0a */
  transition: all .25s ease;
}
```

Card title: Inter 700 / 18 / `#ffffff`. Card body: Inter 400 / 14 / `#a8a8aa`.

## B7. Case-study tile (640 × 330.54)

- Surface `#121217` on `#0f0f14` page.
- Border 1 px `#252529`.
- Radius `15px`.
- Padding 32 internal.
- Top-left: brand logo + "Glow" ellipse halo (327 × 270 outer, 187 × 77 inner).
- Bottom-left text block (114 tall):
  - Eyebrow pill — `Industry / MSP` or `Direct` (Inter 700 / 10–12, uppercase, ~4 px tracked, tag color).
  - Title (Inter 700 / 18 — `Medium/Bold`).
  - Optional play icon for the video variant.
- Hover: lift `translateY(-2px)`, surface to `--oo-bg-glass-4`.

## B8. Two-column case-study body (1440 wide)

- Left column **Rich Text** (781 wide). Stack of `Challenge → Solution → Results → Looking Forward → Insights` blocks separated by 1-px `#252529` dividers.
- Right column **Sticky info card** (372 wide). Two stacked containers:
  - Top: brand logo + meta rows (`Industry`, `Headquarters`).
  - Bottom: Table of Content / About card.
- Each Rich Text block:
  - Eyebrow `Label` (e.g. "Challenge", "Solution", "Results") — Inter 700 / 10–12, uppercase, ~4 px tracked.
  - H3 / Section heading (Satoshi 700 / 32) for the block title.
  - Body copy — Inter 400 / 16 / `1.60` (`Regular/Normal`).
  - Optional H3 sub-block titles — Satoshi 700 / 32.
  - Stat callouts — large numerals (e.g. `30%`, `100%`, `95%+`, `<24 Hrs`) rendered at H1/H2 scale, often in `#aaff00`.

## B9. Testimonial card (781 × 180)

- Pull-quote — Satoshi 500 / 24 / `1.40` (`H5 [Medium]`).
- Attribution — Inter 500 / 14, `#a8a8aa`.

## B10. Tag chips (status / category)

Use the 5-color tag system from `design.md` §1.5.

```css
.tag {
  display: inline-flex; align-items: center;
  font: 700 11px/1 var(--oo-font-body);
  letter-spacing: 1px; text-transform: uppercase;
  padding: 4px 10px; border-radius: 4px;
  border: 1px solid;
}
.tag.cyan   { color: var(--oo-tag-cyan-text);   background: var(--oo-tag-cyan-bg);   border-color: var(--oo-tag-cyan-border); }
.tag.green  { color: var(--oo-tag-green-text);  background: var(--oo-tag-green-bg);  border-color: var(--oo-tag-green-border); }
.tag.red    { color: var(--oo-tag-red-text);    background: var(--oo-tag-red-bg);    border-color: var(--oo-tag-red-border); }
.tag.purple { color: var(--oo-tag-purple-text); background: var(--oo-tag-purple-bg); border-color: var(--oo-tag-purple-border); }
.tag.orange { color: var(--oo-tag-orange-text); background: var(--oo-tag-orange-bg); border-color: var(--oo-tag-orange-border); }
```

---

# Part C — Cross-cutting

## C1. Stat callout (single big number)

```css
.stat-callout .num   { font: 700 80px/1 var(--oo-font-heading); color: #aaff00; letter-spacing: -1px; }
.stat-callout .label { font: 700 11px/1 var(--oo-font-body); letter-spacing: 4px; text-transform: uppercase; color: var(--oo-text-secondary); margin-top: 12px; }
```

One per composition (collateral). If you have a lime stat callout, the rest of the comp uses no other lime element.

## C2. Visual support guide (collateral only)

Do not use pictograms. For secondary visuals, choose from the active component system:

- Approved backgrounds from `assets/backgrounds/` for covers and hero surfaces.
- Pattern families from `assets/patterns/`: radial glow, connected dots, ripple spiral, and gradients.
- Product UI crops or lightweight dashboard/table mockups from the UI primitive system.
- Data visuals: single metric, chart, process steps, before/after, numbered list, or stat grid.
- Customer/context photography when the brief has real subject matter.

Keep visual support subordinate to the message. Never place body copy over busy patterns, and do not add decorative assets that do not explain the story.

## C3. Print / export specs

For PDFs and print:
- `#0f0f14` rendered as RGB (not converted to CMYK black) — the slight blue cast is part of the brand
- 300 DPI for print, 150 DPI acceptable for screen-PDFs
- Logo SVGs scale cleanly — never raster-export below the source pixel size

For Figma export: import logo SVGs, set up `--oo-*` color variables matching the tokens in `design.md`, use Satoshi + Inter.

---

# Part D — Fibonacci layout overlay (collateral, slides, social only)

This part maps every collateral format above to a **named Fibonacci pattern** from `references/layout-system.md`. The pattern fixes block geometry; the recipes in Parts A–C above continue to govern colour, type, padding, and atmospheric treatment. **Read `layout-system.md` before authoring any output here** — it defines `1u`, the seven canvases, the slot roles (HERO / HEADLINE / CAPTION / DETAIL / BREATH / MARK / RAIL), and the validation checklist.

> **Scope reminder:** this part applies to brand collateral only. Web product UI (Part B) stays on the 4-px grid in `design.md` §5 — Fibonacci is a hierarchy tool, not a UI grid.

## D1. LinkedIn Banner — A1 / A2 → `PATTERN-BANNER-A "Photo-Headline-Mark"`

Canvas `1584 × 396`, `1u = 48`, grid `33 × 8`. Block plan:

| Block | Size in `u` | Pixel size | Slot | Content rule |
|---|---|---|---|---|
| HERO | 21 × 8 | 1008 × 384 | HERO | Connected-dot/ripple pattern, product UI crop, data visual, or a single brand-cyan glow ellipse. No pictograms. No photography for company-page banners unless the brief provides real subject matter. |
| HEADLINE | 8 × 8 | 384 × 384 | HEADLINE | Eyebrow (lime, 11px tracked) + Satoshi 700/48 headline, 1–2 lines. |
| MARK | 3 × 8 | 144 × 384 | MARK + meta | `openOps_logo_inline_white.svg` at `height: 36px`, top-aligned. Below: 11px tracked meta (URL or version). |
| RAIL | 1 × 8 | 48 × 384 | RAIL | Solid `#aaff00` accent column on the right edge — the one green moment. |

12-px y-slack at the bottom is safety zone. Personal-profile variant (A2) drops the MARK logo to 28px or omits it entirely.

## D2. Social Square (LinkedIn / IG) — A3 → `PATTERN-SQ-A "L-Frame"` (default) or `PATTERN-SQ-D` (quote)

Canvas `1080 × 1080`, `1u = 80`, grid `13 × 13`. **Default — `PATTERN-SQ-A`:**

| Block | Size in `u` | Pixel size | Slot | Content rule |
|---|---|---|---|---|
| HERO | 8 × 8 | 640 × 640 | HERO | Top-left. Photo, product UI crop, data visual, approved pattern, or solid gradient field. |
| HEADLINE | 5 × 8 | 400 × 640 | HEADLINE | Top-right. Solid `#0f0f14`. Eyebrow + Satoshi 700/48 in 2–4 lines. |
| CAPTION | 8 × 5 | 640 × 400 | CAPTION | Bottom-left. Solid `#121217`. Tracked tag + Inter 16 body (≤3 lines) + meta. |
| BREATH | 5 × 5 | 400 × 400 | BREATH + MARK | Bottom-right. Solid `#aaff00` OR `#58c8b2`. MARK overlaid: `openOps_logo_icon_white.svg` at `height: 64px`, centred. |

For quote/testimonial posts, swap to `PATTERN-SQ-D`: the quote occupies the `13×8` top block and is the hero.

40-px slack on each side becomes a 20-px symmetric gutter.

## D3. Social Landscape — A4 → use `PATTERN-SLIDE-CONTENT`

The 1200×628 size is close enough to 16:9 that it uses the slide-content pattern at a downscaled `1u`. Compute via `layout-system.md` §2: short = 628, `1u = floor(628/13/4)*4 = 48`, grid `13 × 13` (with 24-px x-slack on the right). Treat as a compact slide-content layout.

## D4. Social Portrait — new format (1080 × 1350) → `PATTERN-PORT-A "Editorial Top"`

Canvas `1080 × 1350`, `1u = 80`, grid `13 × 16`. Block plan:

| Block | Size in `u` | Pixel size | Slot | Content rule |
|---|---|---|---|---|
| HERO | 13 × 8 | 1040 × 640 | HERO | Full-bleed top. Photo, gradient field, product UI crop, or approved pattern. |
| HEADLINE | 8 × 5 | 640 × 400 | HEADLINE | Mid-left, solid `#0f0f14`. Satoshi 700/48 in ≤3 lines. |
| DETAIL | 5 × 5 | 400 × 400 | DETAIL | Mid-right. Stat callout (lime number, Satoshi 700/72) or `#58c8b2` callout chip. |
| CAPTION | 8 × 3 | 640 × 240 | CAPTION | Bottom-left, solid `#121217`. Tag + 1-line Inter 16 + meta. |
| MARK | 5 × 3 | 400 × 240 | MARK | Bottom-right, solid `#0f0f14`. Logo at `height: 32px`, left-aligned + 11px tracked URL. |

For single-stat posts, swap to `PATTERN-PORT-C` — the central `13×8` becomes a giant lime number.

## D5. Slide 16:9 Cover — A5 → `PATTERN-SLIDE-COVER "Headline-Hero"`

Canvas `1920 × 1080`, `1u = 80`, grid `23 × 13` (with 80-px right safety zone). Block plan:

| Block | Size in `u` | Pixel size | Slot | Content rule |
|---|---|---|---|---|
| RAIL | 2 × 13 | 160 × 1040 | RAIL | Left edge. Solid `#aaff00` 2u-wide accent column (replaces the deprecated 4px line). For background-mode covers (`bg-01.jpg`), swap RAIL to BREATH. |
| HEADLINE | 13 × 8 | 1040 × 640 | HEADLINE | Top-mid, solid `#0f0f14`. Eyebrow (lime, 11px tracked) + Satoshi 800/72–96 in 1–3 lines + Inter 17/`#a8a8aa` sub. |
| HERO | 8 × 13 | 640 × 1040 | HERO | Right column, full height. Photo, gradient field, product UI crop, data visual, or approved pattern. |
| CAPTION | 13 × 5 | 1040 × 400 | CAPTION + MARK | Bottom-mid. Logo at `height: 36px` + project meta + date. |

When using **Mode 2 (atmospheric background)** from A5, the RAIL block becomes BREATH and the HERO block becomes BREATH (the bg gradient is the visual anchor — you only place HEADLINE and CAPTION on top of the overlay).

## D6. Slide 16:9 Content — A6 → `PATTERN-SLIDE-CONTENT` / `PATTERN-SLIDE-STATS` / `PATTERN-SLIDE-QUOTE` / `PATTERN-SLIDE-DIVIDER`

Same canvas as D5. Pick by content type:

| Content type | Pattern | Notes |
|---|---|---|
| Two-column (text + visual) | `PATTERN-SLIDE-CONTENT` | 21u headline strip + 8u left + 13u right + 2u MARK rail. |
| Three stats | `PATTERN-SLIDE-STATS` | 23u headline strip + 8/8/5/2 stat row. One number gets `#aaff00`, others stay white. |
| Quote / testimonial | `PATTERN-SLIDE-QUOTE` | 21×8 quote + 21×5 attribution. The quote IS the hero. |
| Section divider | `PATTERN-SLIDE-DIVIDER` | 13×13 single word (gradient permitted) + 8×13 BREATH + 2×13 MARK rail. |

## D7. Case-Study Cover — A7 → `PATTERN-COVER-A "Editorial Hero"` (default) or `PATTERN-COVER-B`

Canvas `2400 × 1600`, `1u = 120`, grid `19 × 13`. Replace the older A4/Letter sizing — this is the canonical case-study cover surface for marketing distribution. **Default — `PATTERN-COVER-A`:**

| Block | Size in `u` | Pixel size | Slot | Content rule |
|---|---|---|---|---|
| HERO | 13 × 13 | 1560 × 1560 | HERO | Full-height left. Hero photo (client / product / context). |
| HEADLINE | 5 × 8 | 600 × 960 | HEADLINE | Top-right, solid `#0f0f14`. Eyebrow + Satoshi 700/64 + sub. |
| DETAIL | 5 × 5 | 600 × 600 | DETAIL | Bottom-right. Project metadata grid: client, role, date, scope, outcome. Inter 14/16. |
| RAIL | 1 × 13 | 120 × 1560 | RAIL | Right edge, solid `#aaff00`. The one green moment. |

For headline-led covers (no strong photography), swap to `PATTERN-COVER-B`. The 120-px x-slack and 40-px y-slack are split as symmetric gutters.

## D8. Zoom Background — A8 → `PATTERN-ZOOM "Quiet-Mark"`

Canvas `1920 × 1080`. The bundled `assets/backgrounds/zoom-bg.png` already follows this pattern — do not regenerate it. If a custom Zoom background is requested, follow the pattern: `23 × 13` BREATH on `#0f0f14` or `bg-07.jpg` with overlay, MARK at `5 × 3` (logo at `height: 64px`) positioned at `(x = 18u, y = 8u)` — i.e. 2u from right edge and 2u from bottom.

## D9. Event Poster (vertical) — new format → `PATTERN-POSTER-A "Vertical Billboard"`

Canvas `1080 × 1920`, `1u = 80`, grid `13 × 23`. Block plan:

| Block | Size in `u` | Pixel size | Slot | Content rule |
|---|---|---|---|---|
| HERO | 13 × 13 | 1040 × 1040 | HERO | Full-bleed top. Photo, product UI crop, gradient field, or data visual. |
| HEADLINE | 8 × 8 | 640 × 640 | HEADLINE | Mid-left. Eyebrow + Satoshi 700/64 event title + date. |
| DETAIL | 5 × 8 | 400 × 640 | DETAIL | Mid-right. Solid `#aaff00` block — large lime QR code, registration URL, or stat. |
| MARK + meta | 13 × 2 | 1040 × 160 | MARK | Footer strip. Logo at `height: 32px` + venue + URL + sponsor list (one row, Inter 14 tracked). |

For stat-centred posters (e.g., a single registration figure), swap to `PATTERN-POSTER-B`.

---

## D10. Pattern selector — what to reach for first

Use this table to pick a pattern when only the format is known:

| Format | First-choice pattern | Alternative |
|---|---|---|
| LinkedIn banner | `PATTERN-BANNER-A` | `PATTERN-BANNER-B` if multi-photo |
| Social square | `PATTERN-SQ-A` | `PATTERN-SQ-D` for quotes; `PATTERN-SQ-C` for portrait-format hero photo |
| Social landscape (1200×628) | `PATTERN-SLIDE-CONTENT` (downscaled) | — |
| Social portrait (1080×1350) | `PATTERN-PORT-A` | `PATTERN-PORT-C` for stat-led; `PATTERN-PORT-B` for hero-only |
| Slide cover | `PATTERN-SLIDE-COVER` | `PATTERN-SLIDE-DIVIDER` for section opens |
| Slide content | `PATTERN-SLIDE-CONTENT` | `PATTERN-SLIDE-STATS` / `PATTERN-SLIDE-QUOTE` |
| Case-study cover (2400×1600) | `PATTERN-COVER-A` | `PATTERN-COVER-B` for headline-led |
| Zoom background | `PATTERN-ZOOM` (use bundled asset first) | — |
| Event poster (1080×1920) | `PATTERN-POSTER-A` | `PATTERN-POSTER-B` for stat-centred |

Run `layout-system.md` §6 validation after composing — never export without it.

---

## D11. PPTX distribution format — image-based with editable overlays

When the user asks for a `.pptx` or `.pdf` deliverable, do not rebuild brand-heavy slides as native PowerPoint shapes. OpenOps brand fidelity depends on exact typography, lime/cyan tokens, clipped glow fields, and asymmetric Fibonacci composition; those details are more reliable when rendered from HTML.

Use the hybrid image-based PPTX pattern:

1. Each slide is a full-bleed PNG render of the source HTML, embedded at `0,0` across the full 13.333 × 7.5 in slide.
2. Editable text overlays are real PPTX text boxes only where a field changes per pitch, such as customer name, consultant contact, date, pricing, or case-study name.
3. Speaker notes on every slide point editors back to the source HTML and rebuild command. Anything beyond overlays round-trips through HTML, not PowerPoint.

Overlay-worthy:

- Cover customer name or "Prepared for" field
- Closing slide consultant signature, contact, or date
- Pricing or scope-specific numbers
- Case-study customer-name slots

Not overlay-worthy:

- Body copy, headlines, and taglines
- Workflow comparison rows or stat numbers from the brief
- Charts, icons, gradients, layout, or other visual styling

If an editable overlay would collide with baked text, render a chrome variant of the slide with that text hidden and use the chrome render as the PPTX background. For reusable templates, prefer a `?chrome=1` parameter handler in the HTML.

### Coordinate system

PPTX `LAYOUT_WIDE` is 13.333 × 7.5 inches, matching 1920 × 1080 px at 144 DPI. Text-box coordinates in the manifest are in inches. Multiply pixel positions by `0.00694` for both x and y.

| Pixel position | Inch position |
|---|---|
| `x=80, y=80` | `x=0.555, y=0.555` |
| `x=160, y=160` | `x=1.111, y=1.111` |
| `x=1840, y=80` | `x=12.778, y=0.555` |

### Token palette in overlays

Reference brand colors in `runs[].options.color` with the `$` prefix:

`$bg`, `$bgSecond`, `$bgGlass`, `$green`, `$cyan`, `$text`, `$textDim`, `$textOnAcc`, `$border`

The build script resolves these against `references/design.md` tokens at build time.

### Caveats to disclose

- Inter is preferred for overlays; commercial heading fonts may fall back on machines without them.
- PowerPoint's color picker shows Office defaults unless the theme XML is post-processed.
- Google Slides usually round-trips cleanly because the file uses images, rectangles, and text boxes; test before customer delivery.

Reference implementation: `examples/scripts/build-pptx.mjs` is the canonical builder, and `examples/scripts/README.md` documents the manifest schema and end-to-end commands.
