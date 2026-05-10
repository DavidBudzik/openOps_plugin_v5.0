# OpenOps Design Baseline

**Source:** Figma file `NTrZ1ybwYafqK64CGdmoWW`, node `4052:41355`, extracted 2026-04-28.

This is the purpose-agnostic style guide for the OpenOps plugin. Use it as the brand baseline for any visual output. It defines visual primitives only: colors, typography, spacing, surfaces, logo rules, accents, motion, and constraints.

This file intentionally does not define product functionality, page structure, user flows, domain-specific copy, social/post dimensions, slide recipes, or webinar/demo content. Those belong in task-specific references, not in the baseline.

## 0. Non-Negotiables

1. **Never distort the logo.** Size logos by `height` only. Keep `width: auto`. Never recolor, rotate, stretch, crop, add glow, or apply shadow.
2. **Brand green is exactly `#aaff00`.** Do not substitute `#AAFF01`, generic lime, chartreuse, or near matches.
3. **Use the dark baseline first.** The default OpenOps canvas is `#0f0f14`; light surfaces are rare exceptions.
4. **Headings use Satoshi, body uses Inter.** Do not use Gilroy or other unapproved display fonts.
5. **Keep the guide purpose-neutral.** Do not bake in vendor names, feature names, demo labels, page copy, or workflow assumptions.

## 1. Design Language

OpenOps should feel dark, precise, technical, and quietly luminous. The system is built from a near-black canvas, crisp white type, restrained gray support text, thin borders, glassy dark panels, and one controlled neon signal.

The visual signature is not decoration-heavy. It comes from:

- deep black-green atmosphere;
- high-contrast white/Satoshi headings;
- Inter body copy with generous line height;
- subtle bordered panels over dark surfaces;
- clipped green/cyan glow fields;
- sparse `#aaff00` emphasis;
- small cyan/green operational icons or status marks.

## 2. Color Tokens

Use these as CSS custom properties in generated HTML, React, decks, or other visual systems.

```css
:root {
  /* Brand accents */
  --oo-brand-green: #aaff00;       /* Primary CTA, one emphasis moment per view */
  --oo-brand-cyan: #58c8b2;        /* Secondary icons, operational marks */
  /* Gradient endpoints — not standalone colors, gradient use only: */
  /* --oo-gradient-cyan-bright: #76f6e7  (display text gradient endpoint) */

  /* Backgrounds — web product */
  --oo-bg-primary: #0f0f14;        /* Default page canvas */
  --oo-bg-secondary: #121217;      /* Cards, elevated surfaces */
  --oo-bg-tertiary: #141419;       /* Compact panels, grouped content */
  --oo-bg-elevated: #19191D;       /* Hover / selected state backgrounds */
  --oo-bg-highlight: #aaff00;      /* Accent band fill */
  --oo-bg-alternate: #ffffff;      /* Inverted / light surfaces */
  --oo-bg-glass-1: #ffffff03;      /* Ultra-thin glass (1% white) */
  --oo-bg-glass-4: #ffffff0a;      /* Glass card surface (4% white) */

  /* Panel surface — collateral-only (slides, posters)
     Used by PATTERN-SLIDE-PANEL: a layered translucent surface over an
     atmospheric background image. Three layers stacked over the gradient:
       1. .panel-body  — rgba(255,255,255,0.10)  (light hairline layer)
       2. cell gaps    — 1-px expose layer 1     (= the divider lines)
       3. .panel-cell  — rgba(15,17,22,0.62)     (dark glass content surface)
     The cell glass is darker than the panel-body so the gap reads as a
     subtle lighter hairline between cells. Atmospheric gradient breathes
     through both layers (more strongly through gaps, more darkened through
     cells). */
  --oo-bg-panel-body:   rgba(255, 255, 255, 0.10);  /* hairline layer — exposed at gaps */
  --oo-bg-panel-cell:   rgba(15, 17, 22, 0.62);     /* dark glass — content cells */
  --oo-border-panel:    rgba(255, 255, 255, 0.10);  /* 1-px top/bottom panel edge */
  --oo-border-panel-gap: 1px;                        /* gap between cells = visible divider */

  /* Borders */
  --oo-border-primary: #252529;    /* Default card edges, dividers */
  --oo-border-secondary: #505054;  /* Hover, emphasized, active */

  /* Text */
  --oo-text-primary: #ffffff;      /* Headings, primary body */
  --oo-text-secondary: #a8a8aa;    /* Supporting copy, meta labels */
  --oo-text-meta-cool: #8892a4;    /* Cool-grey meta — "v.1 · April 2026", "/06" total */
  --oo-text-on-accent: #0f0f14;    /* Text on #aaff00 surfaces */

  /* Effects */
  --oo-blur-bg: 30px;
  --oo-blur-fg: 50px;
}
```

If a tool cannot render 8-digit hex values, use equivalent rgba:

| Token | Fallback |
|---|---|
| `#ffffff0a` | `rgba(255, 255, 255, 0.04)` |

### Tag system (6 colors)

Each tag has three variants: text at full opacity, BG at 10%, border at 20%.

| Color | Text | BG | Border | Use |
|---|---|---|---|---|
| Cyan | `#58c8b2` | `#58c8b21a` | `#58c8b233` | Technical / system |
| Green | `#78ce59` | `#78ce591a` | `#78ce5933` | Success, active, positive |
| Red | `#ea6d6d` | `#ea6d6d1a` | `#ea6d6d33` | Error, warning, risk |
| Orange | `#e9a333` | `#e9a3331a` | `#e9a33333` | Caution, pending |
| Pink | `#db5ad6` | `#db5ad61a` | `#db5ad633` | Creative, marketing |
| Purple | `#9349e1` | `#9349e11a` | `#9349e133` | Analytics, premium, AI |

## 3. Color Use

### Canvas

`#0f0f14` is the default page or artifact background. Use `#121217` and `#141419` for secondary elevation, rails, compact panels, or darker grouped content. Use `#19191D` only for hover and selected states.

### Text

Use white for primary headings and body on dark surfaces. Use `#a8a8aa` for secondary body, breadcrumbs, metadata, supporting labels, and quiet UI text.

### Accent

`#aaff00` is a signal, not a fill. Use it for one of:

- a primary CTA;
- one display word or phrase;
- a small active/status indicator;
- a brand mark or focus ring.

Avoid multiple competing green moments in one view.

### Cyan

`#58c8b2` is a secondary brand color for icons, operational marks, and small status indicators. `#76f6e7` is a gradient endpoint only — do not use it as a standalone fill or text color.

### Tags

Use the 6-color tag system for category chips, status badges, and content labels. Do not use `#aaff00` as a tag color — it conflicts with the primary accent signal.

### Eyebrow color rule

Eyebrows are short, all-caps, tracked metadata labels above a hero element. Color depends on whether the slide already has a lime hero:

- **Slide has a lime hero stat / lime hero word** → eyebrow is **cyan `#58c8b2`** (preserves the one-green-moment rule).
- **Slide has no other lime element** → eyebrow can be **lime `#aaff00`** as the green moment.

PATTERN-SLIDE-PANEL slides almost always carry a lime hero stat, so eyebrows on those slides default to cyan. The lime page number in the right rail is the slide's lime moment when the hero stat is white.

### WCAG Contrast Pairings

| Foreground | Background | Ratio | Level |
|---|---|---|---|
| `#ffffff` | `#0f0f14` | ~15.0:1 | **AAA** |
| `#a8a8aa` | `#0f0f14` | ~4.5:1 | **AA** |
| `#0f0f14` | `#aaff00` | ~12.4:1 | **AAA** — CTA button text |
| `#aaff00` | `#0f0f14` | ~12.4:1 | **AAA** — links, accents on dark |
| `#58c8b2` | `#0f0f14` | ~5.4:1 | **AA** — cyan on dark canvas |
| `#ffffff` | `#121217` | ~14.5:1 | **AAA** — card primary text |
| `#a8a8aa` | `#121217` | ~4.3:1 | **AA** — card secondary text |
| `#78ce59` | `#0f0f14` | ~6.4:1 | **AA** — green tag text |
| `#ea6d6d` | `#0f0f14` | ~4.6:1 | **AA** — red tag text |

Do not place `#a8a8aa` secondary text over `#141419` or `#19191D` backgrounds — contrast drops below AA threshold.

### OKLCH in Code

When writing CSS gradients or tinting neutrals in code, prefer `oklch()` over `hsl()` for perceptual uniformity. Token hex values from Figma remain authoritative — OKLCH is a code-authoring preference, not a token replacement.

## 4. Typography

### Font Stack

```css
:root {
  --oo-font-heading: "Satoshi", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --oo-font-body:    "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
```

Use Satoshi for headings and major display moments. Use Inter for body, buttons, metadata, lists, chips, and interface text. Letter spacing is `0` unless a very small uppercase metadata label explicitly needs tracking.

### Figma-Derived Type Scale

The token names below match the brand-book Figma file (`OcF8XitcsE3bnUoOp2ZTPT`) variable names exactly.

| Role | Token | Family | Weight | Size | Line Height | Use |
|---|---|---|---:|---:|---:|---|
| Display giant | — | Satoshi | 900 (Black) | 120 px | 1.10 | Cover hero (1-2 lines max) and big stat numbers |
| H1 | `Heading/H1` | Satoshi | 700 (Bold) | 72 px | 1.10 | Slide title in HEADLINE 23×5 zone |
| H2 | `Heading/H2` | Satoshi | 700 (Bold) | 56 px | 1.10 | Hero CTA card headlines (slide 06: "$60K investment.") |
| H3 | `Heading/H3` | Satoshi | 700 (Bold) | 32 px | 1.20 | Panel cell titles ("The Challenge", "Usage optimisation"), hero stat numerals on summary rows |
| H4 | `Heading/H4/Bold` | Satoshi | 700 (Bold) | 28 px | 1.30 | CTA card body line |
| H5 / Medium | `Heading/H5/Medium` | Satoshi | 500 (Medium) | 24 px | 1.40 | Panel cell body, slide subtitle, vertical brand text |
| Hero subtitle (sub-stat) | — | Satoshi | 700 (Bold) | 44 px | 1.10 | Below the giant lime stat ("open recommendations awaiting action") |
| Large / Semi Bold | `Text/Large/Semi Bold` | Inter | 600 | 20 px | 1.50 | Header meta ("v.1 · April 2026") |
| Large / Medium | `Text/Large/Medium` | Inter | 500 | 20 px | 1.50 | Action card body, included-item title |
| Medium / Medium | `Text/Medium/Medium` | Inter | 500 | 18 px | 1.60 | Waterfall row label + value, stat-row label |
| Regular / Medium | `Text/Regular/Medium` | Inter | 500 | 16 px | 1.60 | Button labels, dense controls |
| Eyebrow / cyan | — | Inter | 700 (Bold) | 16 px | normal | Cyan eyebrows above hero stats. Tracking 2.2px, uppercase |
| Eyebrow / lime (cover) | — | Inter | 700 (Bold) | 14 px | 1.0 | Cover slide eyebrow ("PLATFORM OVERVIEW"). Tracking 2.8px, uppercase |
| Tagline | `Heading/Tagline` | Inter | 500 (Medium) | 14 px | 1.40 | Short support line, "/06" page total |
| Page number | — | Inter | 500 (Medium) | 44 px | 1.18 | Bottom-right page indicator. Tracking 1.98px, uppercase, lime |
| Stat / Inter Black | — | Inter | 900 (Black) | 120 px | 1.0 | Giant stat — note: Inter Black, NOT Satoshi. Tracking -3.52px. |
| Action number | — | Inter | 600 (SemiBold) | 32 px | 1.25 | "01", "02" leading numbers in cells. Tracking -3.52px, lime |

### Type Rules

- Use no more than three weights in one composition.
- Do not use heavy Inter as a replacement for Satoshi headings.
- Do not put gradients on body copy, labels, or paragraph text.
- Body text should breathe. Default body line-height is `1.6`.
- Avoid all-caps except tiny metadata or system labels.
- Pair display (Satoshi) and body (Inter) at a minimum 1.25× size ratio between adjacent scale steps.
- For marketing/collateral surfaces use fluid sizing (`clamp()`); for product UI use fixed `rem` values from the scale table above.

### Selecting New Display Typefaces

Satoshi (heading) and Inter (body) are fixed — do not replace them. If a one-off decorative display font is ever needed for a campaign:

1. Write 3 brand words (e.g. "precise, technical, decisive").
2. List the first 5 fonts that come to mind — these are reflexes. Reject all of them.
3. Browse Fontshare or Google Fonts using brand words as filter.
4. Banned regardless of context: Satoshi, Fraunces, Syne, Space Mono, DM Sans, Instrument Sans, Outfit, Plus Jakarta Sans, Cabinet Grotesk, Clash Display, General Sans.

## 5. Spacing

The baseline uses a 4-px grid. Prefer values from this set:

| Token | Value | Use |
|---|---:|---|
| `--space-1` | 4 px | Tiny icon/text gap |
| `--space-2` | 8 px | Row gaps, icon plus label |
| `--space-3` | 12 px | Breadcrumbs, compact panel padding |
| `--space-4` | 16 px | Standard stacked gap |
| `--space-6` | 24 px | Button horizontal padding, grouped controls |
| `--space-8` | 32 px | Content card padding, major inner gap |
| `--space-12` | 48 px | Wide group separation |
| `--space-16` | 64 px | Page gutter, section padding |
| `--space-20` | 80 px | CTA or large section top padding |

Observed layout anchors:

- Desktop canvas: 1440 px wide.
- Outer page gutter: 64 px.
- Main content column: 896 px.
- Right rail / side panel: 363 px.
- Content card padding: 32 px.
- Hero vertical rhythm: 64 px.
- CTA band padding: 80 px top, 56 px bottom, 64 px sides.

Use these as proportions, not as page-specific mandates. For narrower screens, collapse to one column and preserve the 20-32 px readable gutter range.

### Spacing Rules

- Use `gap` (not margins) for spacing between sibling elements in flex or grid layouts.
- Vary spacing values to signal hierarchy — avoid flat uniform gaps across all sections and elements.
- Body text columns must not exceed ~75ch wide.

## 6. Radius

The Figma variables expose a default `Border Radius` of 15 px, while the selected node also uses smaller local radii for compact controls. Use this scale:

| Radius | Use |
|---:|---|
| 6 px | Small chips, compact list rows |
| 8 px | Buttons and compact actions |
| 10 px | Logo/media cards and side panels |
| 15 px | Primary content panels and large cards |

Do not use pill buttons or `999px` radius. Keep corners geometric and restrained.

## 7. Surfaces

### Primary Surface

Use for large content panels:

```css
.oo-panel {
  background: var(--oo-bg-primary);
  border: 1px solid var(--oo-border-primary);
  border-radius: 15px;
  padding: 32px;
  overflow: hidden;
}
```

Primary panels may contain a clipped ambient glow background. The glow should support hierarchy, not become the subject.

### Secondary Surface

Use for side rails, compact groups, and persistent information blocks:

```css
.oo-rail {
  background: var(--oo-bg-secondary);
  border: 1px solid var(--oo-border-primary);
  border-radius: 10px;
  padding: 18px 12px;
}
```

### Glass Control

Use for secondary buttons, time chips, metadata capsules, and quiet controls:

```css
.oo-glass {
  background: var(--oo-bg-glass-4);
  border: 1px solid var(--oo-border-secondary);
  backdrop-filter: blur(15px);
}
```

### Translucent Panel (collateral only — slides, posters)

Use for the body of any slide that follows `PATTERN-SLIDE-PANEL`. Three layered translucent surfaces over the atmospheric background:

```
[atmospheric gradient bg]                           ← lowest layer, full slide
  ↓ shows through:
[.oo-panel-glass]   rgba(255, 255, 255, 0.10)       ← panel body — exposed at cell gaps
  ↓ shows through:
[.oo-panel-cell]    rgba(15, 17, 22, 0.62)          ← dark glass content cells (top layer)
```

The cells are darker than the panel-body, so the 1-px gaps between cells read as subtle lighter hairlines (the panel-body showing through). The atmospheric gradient is visible through both translucent layers — strongest through gaps, mostly muted through cells.

```css
.oo-panel-glass {
  /* Panel body — fixed 576px (Figma frame value).
     The remaining ~83px below the panel exposes the gradient as breathing room. */
  flex: 0 0 576px;
  background: var(--oo-bg-panel-body);             /* rgba(255,255,255,0.10) */
  border-top:    1px solid var(--oo-border-panel);
  border-bottom: 1px solid var(--oo-border-panel);
  display: flex;
  gap: 1px;                                         /* exposes the panel-body as dividers */
  height: 576px;
}
.oo-panel-glass > .oo-panel-cell {
  background: var(--oo-bg-panel-cell);              /* rgba(15,17,22,0.62) — dark glass */
}
```

**Title zone above the panel is transparent** — the gradient continues uninterrupted from the slide top through the title zone, behind the panel cells, and into the breathing room below.

**Right rail (chrome) is also transparent** — the gradient flows through behind the small icon mark, vertical brand text, and lime page number.

No outer border-radius on the panel — its edges run full-bleed left and right. Do not wrap each cell in its own border or shadow; the gap-as-divider is the visual structure.

## 8. Buttons And Controls

### Primary Button

```css
.oo-button-primary {
  background: var(--oo-brand-green);
  color: var(--oo-text-on-accent);
  border: 0;
  border-radius: 8px;
  padding: 10px 24px;
  font: 500 16px/1.6 var(--oo-font-body);
}
```

### Secondary Button

```css
.oo-button-secondary {
  background: var(--oo-bg-glass-4);
  color: var(--oo-text-primary);
  border: 1px solid var(--oo-border-secondary);
  border-radius: 8px;
  padding: 10px 24px;
  font: 500 16px/1.6 var(--oo-font-body);
  backdrop-filter: blur(15px);
}
```

### Compact Chip

```css
.oo-chip {
  background: var(--oo-bg-glass-4);
  color: var(--oo-text-secondary);
  border: 1px solid var(--oo-border-secondary);
  border-radius: 6px;
  padding: 4px 8px;
  font: 600 14px/1.6 var(--oo-font-body);
}
```

Controls should be text-efficient and visually quiet. Use icon plus label where the action or status benefits from quick scanning.

## 9. Gradients And Glow

Use gradients only for display emphasis or atmospheric backgrounds.

### Display Gradient

Observed display gradient language:

```css
.oo-gradient-text {
  background: linear-gradient(269deg, #76f6e7 0%, #aaff00 35%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

Use this on one display word or short phrase, never on full paragraphs.

### Atmospheric Glow

Use large clipped ellipses or SVG glow fields behind content. Keep them soft, cropped, and subordinate:

- green/cyan glow on dark background;
- blur around 80-100 px for large bands;
- opacity low enough that text contrast remains high;
- one dominant glow field per section;
- never place glow directly under small text.

## 10. Iconography

Icons are functional marks, not illustrations.

Observed sizes:

- 18 px for small inline controls;
- 24 px for disclosure or utility icons;
- 32 px for breadcrumb/home marks;
- 40 px for section-leading icons.

Use line/simple glyphs that inherit `currentColor` or use one brand accent. Do not use multicolor UI icons unless the icon is a partner/customer logo.

## 11. Assets

See `assets/registry.md` for the full asset registry — paths, usage rules, logo sizing scale, and instructions for adding new assets.

## 12. Motion

Motion is restrained and utility-led.

| Motion | Value | Use |
|---|---|---|
| Default | `transition: all .2s ease` | Hover/focus |
| Slow | `transition: all .25s ease` | Panel or surface shift |
| Reveal | `transition: opacity .55s ease, transform .55s ease` | Section entrance |

Avoid bounce, spring, elastic overshoot, excessive parallax, or decorative motion that makes dense content harder to read.

## 13. Accessibility

- Maintain strong contrast on the dark canvas.
- Do not place small text over glow-heavy areas.
- Keep focus states visible; `#aaff00` is acceptable for focus rings.
- Do not rely on green alone to communicate status.
- Preserve readable line lengths for body copy.
- Keep touch targets at least 40 px high when output is interactive.

## 14. Anti-Patterns

Do not use:

- `#AAFF01` as the brand green for new Figma-baseline work (the brand-book Figma file mixes both `#aaff01` and `#aaff00` — always normalize to `#aaff00`);
- `#0c0c18` as the main canvas (collateral only);
- `#132541` navy (deprecated v3.0);
- `#01603e` deep-sea-green (removed — no Figma basis, no documented use);
- `#ffffff03` glass-1 (removed — imperceptible, use `--oo-bg-glass` instead);
- Gilroy, Open Sans, Roboto, or random display fonts for headings (Satoshi is the canonical heading face per the brand-book);
- the old mandatory 4-px lime-to-teal accent line;
- pill buttons or fully rounded capsules;
- `#aaff00` as a tag chip color (conflicts with primary accent signal);
- many green accents competing in one view;
- gradients on paragraph text, labels, or small UI — including `background-clip: text` gradient effects on any text;
- `#76f6e7` bright cyan as a standalone fill or text color (gradient endpoint only);
- glow behind dense body copy;
- multicolor filled UI icons;
- pictograms in any generated OpenOps output;
- logo effects or width-based logo sizing;
- page-specific demo, webinar, vendor, or feature language in the baseline;
- marketing hero formulas when a task calls for product UI or operational surfaces;
- side-stripe borders (`border-left` or `border-right` > 1 px used as decorative accent stripe);
- glassmorphism as a default or decorative surface style (reserved for specific modal overlays only);
- identical card grids with no hierarchy variation — vary size, weight, or spacing to signal priority;
- nested card-in-card patterns;
- modals as the default interaction pattern for confirmations, forms, or navigation;
- bouncy, spring, or elastic easing on UI transitions — use linear or ease-out only;
- centering all content on every surface — reserve center alignment for hero moments and empty states;
- body text columns wider than ~75ch;
- decorative sparklines or micro-charts with no data purpose.

## 15. Background Asset Catalog

Eight atmospheric background images live at `assets/backgrounds/`. All are designed for dark-canvas collateral only — do not use them in web product UI.

### Visual catalog

| File | Visual character | Best use |
|---|---|---|
| `bg-01.jpg` | Lime–teal diagonal sweep, lime-dominant, strong contrast | Deck cover slides, hero banners |
| `bg-02.jpg` | Deep blue center, lime corners, cooler tone | LinkedIn banners, professional decks |
| `bg-03.jpg` | Lime top-glow → teal lower half, vertical gradient | Cover slides, event posters |
| `bg-05.jpg` | Concentrated lime flare left, cyan wash right | Stat-heavy slides, feature reveals |
| `bg-06.jpg` | Lime-dominant mesh, warmer green overall | Marketing social posts, carousels |
| `bg-07.jpg` | Deep navy-blue dominant, subtle lime glow right | Executive decks, dark subdued covers |
| `ln-banner-bg.jpg` | Dark with lime hex-circuit pattern texture | LinkedIn banners, technical backgrounds |
| `zoom-bg.png` | Teal gradient, OpenOps logo watermark pre-baked | Zoom / video call backgrounds **only** |

### Usage rules

1. **Two layout modes — pick one for the whole deck.**
   - **Cover-only mode (legacy)** — bg image lives on cover/title slides only. Content slides stay on solid `#0f0f14`.
   - **Deck-wide atmosphere (PATTERN-SLIDE-PANEL default)** — the same bg image sits behind every slide. On content slides it's masked by a solid title zone at the top and shows through only inside the translucent panel below. This is the default mode for sales/customer decks.
2. **Always apply a directional dark overlay (cover-only mode).** Text is left-aligned, so use `linear-gradient(90deg, rgba(15,15,20,0.85) 0%, rgba(15,15,20,0.2) 60%, rgba(15,15,20,0) 100%)` so the left text zone is readable and the right side lets the atmosphere breathe.
3. **`zoom-bg.png` is pre-baked — do not use it as a slide or banner background.** It is for Zoom / Meet backgrounds only and has an embedded logo.
4. **Skip the accent bar** when using an atmospheric background — the gradient itself is the visual anchor. The 4-px lime→teal accent bar is for solid-dark-canvas slides only.
5. **No pictograms** when using a background. Do not add extra decorative asset clusters on top of the gradient; use the background, overlay, typography, and approved pattern families only.
6. **Default background**: `OpenOps-BG-01.jpg` (canonical filename in the brand-book Figma; the synthetic `bg-07.jpg` in the legacy catalog is the same image). It has a deep navy → teal → lime gradient that pairs with the panel's `rgba(255,255,255,0.10)` overlay without losing AA contrast.
7. **PATTERN-SLIDE-PANEL is the plugin-wide default for slide deliverables.** If the user asks for a deck without specifying treatment, generate against PATTERN-SLIDE-PANEL. The cards-on-canvas mode (`PATTERN-SLIDE-CONTENT`) is opt-in for technical/internal decks where atmosphere reads as marketing fluff.

### CSS pattern for a background-enhanced cover slide

```css
.slide-cover {
  position: relative;
  background-image: url('assets/backgrounds/bg-01.jpg');
  background-size: cover;
  background-position: center;
}
.slide-cover::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(
    90deg,
    rgba(15, 15, 20, 0.88) 0%,
    rgba(15, 15, 20, 0.55) 45%,
    rgba(15, 15, 20, 0.10) 100%
  );
  pointer-events: none;
}
/* All content sits above the overlay */
.slide-cover > * { position: relative; z-index: 1; }
```

---

## 16. Baseline Checklist

Before producing an OpenOps visual output:

1. Set the canvas to `#0f0f14`.
2. Load Satoshi for headings and Inter for body.
3. Use `#aaff00` exactly for the primary brand signal.
4. Pick one green moment.
5. Build surfaces from `#121217`, `#141419`, glass alpha, and border tokens.
6. Use radius from the 6 / 8 / 10 / 15 px scale.
7. Keep content on a 4-px spacing grid.
8. Size logos by height only.
9. Avoid page-specific assumptions unless another task reference provides them.
10. Use `gap` (not margins) for sibling spacing in flex/grid.
11. Vary spacing values to signal hierarchy — no flat uniform gaps.
12. Keep body text columns ≤ 75ch.
13. Validate against §14 anti-patterns — explicitly check: gradient text, side-stripe borders, glassmorphism, identical card grids, nested cards, elastic easing, centering everything.
14. For deck/slide cover outputs: consider using a background from §15 with the directional dark overlay. Default to `bg-01.jpg`. Skip the accent bar and any pictogram/decorative asset cluster when a background is used.
10. Check anti-patterns before final output.
