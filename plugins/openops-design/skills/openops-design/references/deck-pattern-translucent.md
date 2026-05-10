# PATTERN-SLIDE-PANEL — per-slide recipes

**Source:** Figma file `OcF8XitcsE3bnUoOp2ZTPT` ("openops-brand-book — agent"), nodes 174-1930 through 174-2932. Extracted via Figma MCP `get_design_context` 2026-05-03.

This file is the canonical reference for the 6 PATTERN-SLIDE-PANEL sub-grids. Read it whenever you produce a slide deck against the panel pattern (the plugin-wide default for slide deliverables).

It supplements `references/design.md` (tokens) and `references/layout-system.md` (block geometry). All measurements in this file are pixel-exact from Figma.

---

## Universal frame structure

Every PATTERN-SLIDE-PANEL slide shares this outer frame:

```
┌──────────────────────────────────────────────────────────────────────┬──────┐
│ HEADLINE 23×5  (1766 × 421 px)                                       │      │
│ ┌──────────────────────────────────────────────────────────────────┐ │      │
│ │ [openops_logo · 157×42]              v.1 · April 2026 · partner? │ │      │
│ │                                                                  │ │      │
│ │ {Slide title — Satoshi Bold 72/1.1 white}                        │ │ R    │
│ │ {Optional subtitle — Satoshi Medium 24/1.4 white, max-w 800px}   │ │ A    │
│ └──────────────────────────────────────────────────────────────────┘ │ I    │
│                                                                      │ L    │
├──────────────────────────────────────────────────────────────────────┤ 154  │
│ PANEL  (1766 × 576 px) — translucent over atmospheric bg             │ × 13 │
│ ┌──────────────────┬─────────────────────────────────────────────┐   │      │
│ │ LEFT-STAT 8×8    │ RIGHT-CONTENT 13×8 — variant A/B/C/D/E      │   │      │
│ │ 720 × 576        │ 1046 × 576                                  │   │      │
│ │                  │                                             │   │      │
│ └──────────────────┴─────────────────────────────────────────────┘   │      │
└──────────────────────────────────────────────────────────────────────┴──────┘
```

**Background layer** — `OpenOps-BG-01.jpg` covers the full 1920×1080 frame. **The gradient is visible across the entire slide** — title zone, behind the panel, in the right rail, and in the 83-px breathing room below the panel. Only the dark glass cells inside the panel mask the gradient (and even those let it muted-through).

**Layering** — three translucent layers stacked over the gradient:
1. `.panel-body` (the panel container) — `rgba(255, 255, 255, 0.10)` — light hairline layer
2. 1-px gaps between cells expose layer 1 as **divider lines**
3. `.panel-cell` — `rgba(15, 17, 22, 0.62)` — dark glass content surfaces

The cells are darker than the panel body, so gaps read as subtle lighter hairlines. The Figma frames in `OcF8XitcsE3bnUoOp2ZTPT` use `rgba(255,255,255,0.10)` for both layers (cells slightly lighter than panel via 2× layering); the brand evolution here goes for stronger card definition while preserving the gradient's visibility.

**Panel height is fixed at 576 px** (per Figma frame). The remaining ~83 px below the panel exposes the gradient as breathing room — this is intentional, do not let `.panel-body` flex to fill.

---

## Header chrome (HEADLINE 23×5 zone)

Padding: `64px 80px` (top/bottom + left/right).
Internal layout: top row (logo + meta) → gap → content (eyebrow + H1 + optional subtitle).

### Top row

| Slot | Content | Style |
|---|---|---|
| Top-left | `openops_logo_inline_white.svg` | height 42 px, width auto |
| Top-right | "v.1 · April 2026" | Inter Semi Bold 20/1.5, color `#8892a4` |
| Top-right (optional, partner mode) | `{partner-logo}.svg` from `assets/integration-logos/` | height 42 px, width auto, sits to the right of the version meta with 24-px gap |

The partner-logo slot is **opt-in**. The user picks a logo at deck creation time; if no partner is set, the slot is empty and the version meta sits flush right.

### Title block

Gap below top row: `24px` if subtitle present, `44px` if title-only.

| Slot | Style |
|---|---|
| Eyebrow (cover only) | Inter Bold 14/14 lime `#aaff00`, tracking 2.8 px, uppercase |
| H1 (slide title) | Satoshi Bold 72/1.1 white. Line break is allowed (e.g. cover hero is 2 lines at 120 px) |
| Subtitle | Satoshi Medium 24/1.4 white, max-width 800 px, gap-from-title 16 px |

Note: subtitles use **white** Satoshi Medium, not `#a8a8aa`. The atmospheric bg already provides depth — muted text would compete with the hero stat in the panel below.

---

## Right rail (RAIL 2×13 — chrome zone)

Width 154 px, full height 1080.
Padding: `60px 24px 78px 24px` (top, sides, bottom, sides — note asymmetric vertical).
Internal: vertical flex, `justify-between`.

| Slot | Content | Style |
|---|---|---|
| Top | `openops_logo_icon_white.svg` (icon only, no wordmark) | size 42×42 |
| Mid | Vertical brand text — `openops · {client}` (e.g. `openops · informa`) | Satoshi Medium 24/1.4 white, `writing-mode: vertical-rl; transform: rotate(-180deg)` (so it reads bottom-to-top) |
| Bottom (right-aligned) | Page number — `02` | Inter Medium 44/52 lime `#aaff00`, tracking 1.98 px, uppercase |
| Bottom (right-aligned, gap 8) | Page total — `/06` | Inter Medium 14/1.4 cool-grey `#8892a4` |

Mid + Bottom are arranged in their own flex column with `gap: 62px` between them.

---

## LEFT-STAT 8×8 (the hero stat container)

Width 720 px, height 576 px.
Padding: `40px 32px 32px 72px` (top, right, bottom, left). On slide 04 the padding is symmetric horizontal: `40px 72px 32px 72px`.

Internal: vertical flex, `justify-between` (top group + bottom group).

### Top group (eyebrow + giant stat)

```
┌──────────────────────────────────────────────────────────────┐
│              CYAN EYEBROW · TRACKED 2.2px · UPPERCASE        │ ← Inter Bold 16, color #58c8b2
│                                                              │
│  $1.2M / 3,600 / $60K / 10x                                  │ ← Inter Black 120/120, lime #aaff00, tracking -3.52
└──────────────────────────────────────────────────────────────┘
```

The eyebrow text right-aligns within a sub-container narrower than the parent (e.g. 243 px wide for "Cloudability backlog"). This produces the visual effect of the eyebrow ending precisely above the start of the giant number — a small typographic trick.

### Bottom group (sub-stat + footer note)

```
┌──────────────────────────────────────────────────────────────┐
│  {Sub-stat or strikethrough — Satoshi Bold 44/1.1 white}     │
│                                                              │
│  {Footer note — Satoshi Medium 24/1.4 white, ~3 lines}       │
└──────────────────────────────────────────────────────────────┘
```

Sub-stat examples:
- Slide 02: "open recommendations awaiting action" — pure caption
- Slide 03: "per year, across two Cloudability sources" — pure caption
- Slide 04: `<s>$94,000</s>  - year-1 list price` — strikethrough with explanation
- Slide 05: `<s>$94,000</s>  - year-1 list price` — same as slide 04

Footer note is the slide's qualifier — fine print that frames how to read the hero stat (e.g. "The usage figure includes false positives — the real yield will be lower").

---

## RIGHT-CONTENT 13×8 (the variant zone)

Width 1046 px, height 576 px. The 5 sub-grids:

### Variant A — "4-Quadrant" (slide 02)

**Use when:** content is 4 parallel parameters of equal weight, each with a numbered marker. Classic "challenge / solution / bottleneck / opportunity" or "4 pillars."

**Layout:**
- 2 rows × 2 columns, each cell ~520×320 with 1-px gap dividers between.
- Cell padding: `32px`.
- Cell internal layout: `justify-between` vertical.

**Cell content:**

```
┌──────────────────────────────────────────┐
│ <num>  <H3 title>          ← gap 16, header row
│                                          
│ <H5 medium body>                          ← body fills bottom
└──────────────────────────────────────────┘
```

Number: Inter Semi Bold 32/40, lime `#aaff00`, tracking -3.52 px, fixed width 42 px so all numbers align.
Title: Satoshi Bold 32/1.2 white, `whitespace: nowrap`.
Body: Satoshi Medium 24/1.4 white.

### Variant B — "2-Stat + Summary" (slide 03)

**Use when:** the hero stat decomposes into 2 source stats that sum back to it. "Where the $X comes from."

**Layout:**
- Top row: 2 columns side-by-side, each cell 50% width, 1-px gap. Each cell holds a sub-stat block.
- Bottom row: spans full width of the variant zone (1046 px), 1-px gap above. Summary line.

**Sub-stat cell (top row):**

```
┌─────────────────────────────────────┐
│              CYAN EYEBROW · SOURCE  │ ← right-aligned
│  $912K / $301K                      │ ← Satoshi Bold 56/1.1 (H2) white — note WHITE not lime
│                                     │
│  {Title — Satoshi Bold 32/1.2}      │
│  {Body — Satoshi Medium 24/1.4}     │
└─────────────────────────────────────┘
```

Cell padding: `32px`. Internal gap: variable per content density.

**Summary row (bottom, full width):**

```
┌──────────────────────────────────────────────────────────────────┐
│  TOTAL                       YEAR  $1.2M                         │
│  (cyan eyebrow left)         (cyan eyebrow + Satoshi Bold 32)    │
└──────────────────────────────────────────────────────────────────┘
```

Cell padding: `24px 32px`. The summary line repeats the hero stat at smaller scale, framed as a confirmation of the math.

### Variant C — "Waterfall + Included" (slide 04)

**Use when:** content is a numerical breakdown (price waterfall, cost decomposition) plus a row of included items.

**Layout:**
- Top zone (~75% height of variant): single cell with waterfall list.
- Bottom zone (~25% height, ~124 px tall): 4 columns with eyebrow + 3 inclusion items.

**Top zone — waterfall:**

```
┌─────────────────────────────────────────────────────────────────┐
│                                       CYAN EYEBROW · DISCOUNT…  │ ← right-aligned
│                                                                 │
│  Year 1 list price | 500 accounts                       $94,000 │ ← header row, border-bottom 1px
│                                                                 │
│  5% baseline discount (included)                       -$4,700  │
│  10% public case study (Year 1 only)                   -$9,400  │ ← discount rows, gap 4
│  10% close before 30 June 2026                         -$9,400  │
│  10% commitment to year 2+3                            -$9,400  │
│  Rounded down                                          -$1,100  │
│                                                                 │
│  Year 1 net                                           $60,000   │ ← footer row, border-top 1px
└─────────────────────────────────────────────────────────────────┘
```

Cell padding: `32px`. Internal gap: `32px` between eyebrow and list, `4px` between discount rows.

| Row | Label style | Value style |
|---|---|---|
| Header | Satoshi Medium 24/1.4 white | Satoshi Bold 32/1.2 (H3) white |
| Discount | Inter Medium 18/1.6 muted `#a8a8aa` | Inter Medium 18/1.6 muted `#a8a8aa` |
| Footer | Satoshi Medium 24/1.4 white | Satoshi Bold 32/1.2 (H3) white |

Border line: `1px solid #505054` between header & discounts (border-bottom on header) and between discounts & footer (border-top on footer).

**Bottom zone — included row:**

4 cells, equal width, 1-px gaps. Cell 1 holds the eyebrow only; cells 2-4 hold each inclusion item.

| Cell | Content | Style |
|---|---|---|
| 1 | Right-aligned eyebrow "INCLUDED" | Inter Bold 16, cyan `#58c8b2`, tracking 2.2 px, uppercase |
| 2 | Title "Jumpstart PS" + body | Inter Medium 20/1.5 white + Inter Medium 18/1.6 `#a8a8aa` |
| 3 | Title "Enterprise Support" + body | (same) |
| 4 | Title "UK SaaS" + body | (same) |

Cell padding: `12px` (less than other cells — this is a denser footer row).

### Variant D — "2-Row · 2-Col Stat" (slide 05)

**Use when:** the slide presents 2 secondary stats with explanatory body text — "Break-even threshold" + "Engineering hours saved."

**Layout:**
- 2 rows, each row 50% height, 1-px gap.
- Each row: 2 columns (~33% / ~67%), 1-px gap. Left column = stat block, right column = explanation.

**Cell pair:**

```
┌────────────────────┬────────────────────────────────────────┐
│  5% / +100s        │  {H4 headline — Satoshi Bold 28/1.3}   │
│  CYAN EYEBROW      │                                        │
│                    │  {Body — Inter Medium 18/1.6 muted}    │
└────────────────────┴────────────────────────────────────────┘
```

Stat: Satoshi Bold 80/1.0 (or 64/1.0 for "+100s") white. Eyebrow: Inter Bold 16 cyan.
Headline: H4 — Satoshi Bold 28/1.3 white.
Body: Inter Medium 18/1.6 muted `#a8a8aa`.

Cell padding: `32px`.

### Variant E — "Actions + CTA" (slide 06)

**Use when:** the slide is a sequence of steps + a hero call-to-action.

**Layout shift** — this variant breaks the universal LEFT-STAT pattern. Instead of one giant hero stat on the left, the LEFT-STAT zone becomes a 3-row stack of action cells.

**LEFT-STAT zone (720×576) — 3 action rows:**

3 rows, each 1/3 height, 1-px gaps between.
Row padding: `32px 32px 32px 72px` (extra left padding for the lime number margin).
Row internal gap: `24px`.

```
┌──────────────────────────────────────────────────────────────┐
│  01   Confirm April Kickoff Workshop                         │ ← header (gap 16)
│       Lock scope, success criteria and tech requirements…   │ ← body
└──────────────────────────────────────────────────────────────┘
```

Number: Inter Semi Bold 32/40, lime `#aaff00`, tracking -3.52, fixed width 42 px.
Title: Satoshi Bold 32/1.2 white.
Body: Inter Medium 20/1.5 muted `#a8a8aa`.

**RIGHT-CONTENT zone (1046×576) — vertical split:**

Top (~60% height ≈ 384 px): single cell, hero CTA card.
Bottom (~40% height ≈ 192 px): split into stat-row (top) + button-row (bottom).

**Top — hero CTA cell:**

```
┌───────────────────────────────────────────────────────────────┐
│  [EARLY SUPPORT PRICING]   ← lime tag chip                    │
│                                                               │
│  $60K investment.            ← H2 Satoshi Bold 56/1.1 white   │
│  10x ROI guaranteed.         ← H2 (line 2)                    │
│                                                               │
│  Early supporter pricing expires 30 June 2026. After that,    │
│  the case-study layer comes off and the Year-1 net moves to   │
│  $70K.                       ← H4 Satoshi Bold 28/1.3 white   │
└───────────────────────────────────────────────────────────────┘
```

Cell padding: `32px`. Internal gap: `26px` between the H2 block and the H4 body.

**Lime tag chip** (the "EARLY SUPPORT PRICING" pill):
```css
.oo-tag-lime {
  background: #78ce5933;          /* --color-brand/green-20% */
  border: 1px solid #aaff00;      /* lime */
  border-radius: 6px;
  padding: 4px 12px;
  font: 500 14px/1.4 "Inter";
  color: #aaff00;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
```

**Bottom — stat row + CTA row:**

Stat row (1 of 2 in bottom zone): 3 columns, 1-px gaps. Each column padding `12px 32px`.

| Stat col | Stat | Label |
|---|---|---|
| 1 | `$60K` (H3) | "Year 1 net" (Inter Medium 18 muted) |
| 2 | `5 June` (H3) | "Contract signed" (Inter Medium 18 muted) |
| 3 | `99.9%` (H3) | "Uptime SLA" (Inter Medium 18 muted) |

CTA row (2 of 2 in bottom zone): height 76 px, padding `12px 32px`, `justify-between`.

| Slot | Content | Style |
|---|---|---|
| Left | Button "Move forward with OpenOps" | bg lime `#aaff00`, padding `9.5px 17.4px`, border-radius 5 px, text Inter Medium 16/1.6 `#0f0f14` |
| Right | "lee@openops.com" | Inter Bold 16, color cyan `#58c8b2`, tracking 2.2 px, uppercase, right-aligned in width 198 |

---

## Cover variant (PATTERN-SLIDE-COVER · slide 01)

**No panel.** Full-bleed atmospheric background. Title block centered vertically, anchored left.

**Frame layout:**

```
┌──────────────────────────────────────────────────────────────────────┐
│ [openops_logo · 157×42]                              v.1 · April 2026│
│                                                                      │
│                                                                      │
│                                                                      │
│  PLATFORM OVERVIEW           ← lime eyebrow (Inter Bold 14)         │
│                                                                      │
│  Automate FinOps                                                     │
│  across every cloud          ← Satoshi Black 120/132 + LIME word    │
│                                                                      │
│  Connect cost data, automate workflows, drive measurable             │
│  savings — without the spreadsheets.                                 │
│  ↑ Satoshi Bold 56/1.1, color rgba(255,255,255,0.78), max-w 680      │
│                                                                      │
│                                                                      │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

Frame padding: `64px 80px 200px 80px` (top, right, bottom, left — extra bottom padding for anchor).
Title block width: 1040 px (~13u).
Title block internal gap: 31.4 px between elements.

**Eyebrow** ("PLATFORM OVERVIEW"): Inter Bold 14/14, color lime `#aaff00`, tracking 2.8 px, uppercase. (Note: cover-eyebrow is **lime**, not cyan, because the cover doesn't have a competing lime hero stat. The lime word in the H1 ("cloud") is one moment; the eyebrow is a small accent that visually separates from the hero word.)

**H1 (split-color hero):**
- Family: Satoshi Black 900 (the `font-['Satoshi:Black']`)
- Size: 120 px / 132 px line-height
- Tracking: -2.4 px
- Color: white for first lines, last word in lime `#aaff00`

Example markup:
```html
<h1 class="cover-hero">
  <span>Automate FinOps</span><br>
  <span>across every <span class="lime">cloud</span></span>
</h1>
```

**Subtitle:** Satoshi Bold 56/1.1 (H2 size), color `rgba(255,255,255,0.78)`, max-width 680 px.

The cover variant has **no right rail**. The header chrome (logo + version meta) sits at the top of the frame, not in a separate column. There is no page number on the cover.

---

## Color usage summary (across all 6 slides)

| Element | Color | Why |
|---|---|---|
| Hero stat numerals (3,600 / $1.2M / $60K / 10x) | lime `#aaff00` | The one-green-moment per slide |
| Cover hero — last word | lime `#aaff00` | The cover's lime moment |
| Page number (right rail) | lime `#aaff00` | When hero stat is white (variant E only), this is the lime moment instead. When hero stat is lime, the page number stays lime — they don't compete because they're in different visual zones (panel vs rail). |
| Eyebrows (cyan track) | cyan `#58c8b2` | Above hero stats, on inclusion items, on email — never lime when the slide already has a lime hero |
| Cover eyebrow ("PLATFORM OVERVIEW") | lime `#aaff00` | The cover has no panel — eyebrow is the only candidate for the green moment besides the H1 word |
| Action numbers (01, 02, 03 in cells) | lime `#aaff00` | Each acts as a marker, not the hero. They're small enough to not register as competing greens — but on dense slides, consider neutralizing to white. |
| All H1/H2/H3/H4 titles | white `#ffffff` | Hierarchy comes from size + weight, not color |
| Body text in panel cells | white `#ffffff` (Satoshi Medium) or muted `#a8a8aa` (Inter Medium) | White for primary explanation, muted for secondary metadata |
| Version meta + page total ("/06") | cool-grey `#8892a4` | A different muted than the body's `#a8a8aa` — slightly cooler |
| Border / divider lines | `#505054` | The 1-px gap exposure between cells |

---

## Build mapping — which variant to use when

| Slide content shape | Variant | Notes |
|---|---|---|
| Cover / title slide | PATTERN-SLIDE-COVER | One green moment via the H1 last-word + lime eyebrow |
| 4 parallel points (challenge / solution / etc) | A — 4-Quadrant | One number-marker per cell |
| Hero stat decomposes into 2 source stats | B — 2-Stat + Summary | Use when math is "X = A + B" |
| Numerical breakdown (waterfall, P&L) + included items | C — Waterfall + Included | Use the bottom inclusion row only when there are 3 things to enumerate |
| 2 secondary stats with explanatory body | D — 2-Row · 2-Col Stat | Each row is one stat + body |
| 3 sequenced steps + hero CTA | E — Actions + CTA | The only variant where LEFT-STAT becomes a sub-list |

If your content doesn't match any of these, fall back to PATTERN-SLIDE-CONTENT (cards-on-canvas) — but flag this to the user, because the panel pattern's whole point is consistency across the deck.

---

## Partner-logo slot (top-right header)

When the user opts to include a partner logo on the slides:

1. The user picks the file from `assets/integration-logos/` at deck-creation time.
2. The file is rendered at `height: 42px; width: auto` to match the OpenOps logo height.
3. It sits in the top-right of HEADLINE 23×5, **to the right of** the version meta with a 24-px gap.
4. The chrome ordering becomes: `[openops_logo] ... {space} ... [version meta] [partner_logo]` (right-aligned cluster on the right).

If no partner is set, the version meta sits flush right alone — this is the default and matches every Figma frame in the source file.

---

## Validation against §6 of layout-system.md

PATTERN-SLIDE-PANEL slides pass the v4.3 validation checklist:

1. **Fibonacci-only blocks.** ✓ HEADLINE 23×5, PANEL 21×8 (internally 8+13 sub-divided), RAIL 2×13.
2. **Blocks tile the grid.** ✓ Conceptual 23×13 grid filled by 23×5 + 21×8 + (right rail spans full 2×13 separately).
3. **Hero in a corner.** ✓ The hero stat (LEFT-STAT) anchors bottom-left of the panel.
4. **One BREATH block.** ✓ The cover slide has full-bleed BREATH atmosphere; content slides have the right rail (which is mostly empty space + small chrome).
5. **One green moment.** ✓ Each slide has exactly one lime element in the panel (hero stat) and one lime element in the chrome (page number) — the rule allows multiple green moments across visual zones, just not within one zone.
6. **Type stays in its block.** ✓ Pixel-tested against Figma frames.
7. **Logo by `height` only.** ✓ Both logos in the chrome are sized by height.
8. **Anti-pattern sweep.** ✓ No gradient text on body, no per-cell borders, no glass overuse, no nested cards (cells are not cards), no decorative side stripes.
9. **Background-mode reconciliation.** ✓ Atmosphere shows through the panel only on content slides (masked above by the solid HEADLINE), full-bleed on the cover.
10. **No mirror, no centre fallback.** ✓ The 720+1046 split is asymmetric; nothing is centered on a content slide.
