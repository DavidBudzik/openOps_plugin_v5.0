# HTML Deck Recipe — PATTERN-SLIDE-PANEL

**Read this file for every HTML slide-deck deliverable.** It is the canonical source of exact pixel values, corrected JS patterns, and known failure modes validated against a live 16-slide production deck (Capgemini × OpenOps FinOps Automation, 2026).

Companion files:
- `deck-pattern-translucent.md` — layout intent and Figma pixel source
- `design.md` — brand tokens (colors, fonts, radius)
- `pptx-recipe.md` — PPTX equivalent

---

## §1 Canvas & Zone Layout (1920 × 1080 px)

```
┌─────────────────────────────────────────────────────┬──────┐
│  HEADLINE  0,0  1766 × 421                          │      │
├──────────────────────────────┬──────────────────────┤ RAIL │
│  LEFT-STAT  1,1  718 × 574  │  RIGHT-CONTENT        │      │
│  (within PANEL SHELL)        │  720,0  1046 × 576   │ 154  │
│                              │  (within PANEL SHELL) │  ×   │
│                              │                      │ 1080 │
└──────────────────────────────┴──────────────────────┴──────┘
```

| Zone | left | top | width | height |
|------|------|-----|-------|--------|
| HEADLINE | 0 | 0 | 1766 | 421 |
| PANEL SHELL | 0 | 421 | 1766 | 576 |
| LEFT-STAT cell | 1 | 1 (within shell) | 718 | 574 |
| RIGHT-CONTENT area | 720 | 0 (within shell) | 1046 | 576 |
| RAIL | 1766 | 0 | 154 | 1080 |

**CSS coordinate note:** all zones except LEFT-STAT are positioned absolutely on the slide (1920×1080). LEFT-STAT is `position:absolute` within `.panel-shell`. The 1px gap between LEFT-STAT and RIGHT-CONTENT is the panel-shell's `rgba(255,255,255,0.10)` showing through.

---

## §2 Brand Tokens

```css
/* Use CSS custom properties — never hardcode values */
:root {
  --c-lime:    #aaff00;
  --c-cyan:    #58c8b2;
  --c-white:   #ffffff;
  --c-muted:   #a8a8aa;
  --c-meta:    #8892a4;
  --c-canvas:  #0f0f14;
  --c-cell:    rgba(15,17,22,0.62);
  --c-shell:   rgba(255,255,255,0.10);
}
```

---

## §3 Slide Scaling

The deck renders at exactly 1920 × 1080 px and is CSS-scaled to fit the viewport.

```css
body {
  background: #000;
  display: flex; align-items: center; justify-content: center;
  width: 100vw; height: 100vh; overflow: hidden;
}

#deck {
  width: 1920px; height: 1080px;
  position: relative;
  transform-origin: center center;
  /* JS sets: deck.style.transform = `scale(${Math.min(vw/1920, vh/1080)})` */
}
```

```js
function scaleDeck() {
  const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  document.getElementById('deck').style.transform = `scale(${s})`;
}
window.addEventListener('resize', scaleDeck);
scaleDeck();
```

---

## §4 HEADLINE Zone — CSS

```css
.sl-hl {
  position: absolute;
  left: 0; top: 0; width: 1766px; height: 421px;
}

/* Logo — inline SVG div, NOT <img> */
.hl-logo {
  position: absolute;
  left: 80px; top: 64px;
  height: 42px; width: auto;
  display: inline-flex; align-items: center;
}

/* Meta (version / partner label) */
.hl-meta {
  position: absolute;
  right: 94px; top: 56px;
  font-family: 'Inter', sans-serif;
  font-size: 18px; font-weight: 700;
  color: #8892a4; letter-spacing: 0.02em;
}

/* Slide title — UNIFORM 64px across ALL content slides */
/* bottom: 72px = hard clamp that prevents bleeding into subtitle zone */
.hl-title {
  position: absolute;
  left: 80px; top: 148px; bottom: 72px;
  width: 1620px;
  font-family: 'Satoshi', 'Inter', sans-serif;
  font-size: 64px; font-weight: 700;
  color: #fff;
  line-height: 1.10; letter-spacing: -1px;
  overflow: hidden;   /* never bleeds into subtitle zone */
}
/* ⚠ DO NOT vary font-size by title length — use 64px uniformly.
   At 64px Satoshi Bold, even a 43-char title fits in one line
   within the 1620px container (~1430px estimated width). */

/* Subtitle — anchored to bottom of zone, never overlapped by title */
.hl-sub {
  position: absolute;
  left: 80px; bottom: 28px;
  width: 1400px;
  font-family: 'Satoshi', 'Inter', sans-serif;
  font-size: 26px; font-weight: 400;
  color: rgba(255,255,255,0.65);
  line-height: 1.35;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
/* ⚠ NEVER use top: positioning for subtitle — it will be covered by
   a wrapping title. Always use bottom: 28px so the gap is guaranteed. */
```

---

## §5 PANEL SHELL + LEFT-STAT — CSS

```css
.sl-ps {
  position: absolute;
  left: 0; top: 421px;
  width: 1766px; height: 576px;
  background: rgba(255,255,255,0.10); /* panel shell — hairlines show through gaps */
}

.sl-ls {
  position: absolute;
  left: 1px; top: 1px; width: 718px; height: 574px;
  background: rgba(15,17,22,0.62);
  display: flex; flex-direction: column;
  padding: 40px 32px 28px 72px;
}

/* Eyebrow label */
.ls-eye {
  font-family: 'Inter', sans-serif;
  font-size: 17px; font-weight: 700;
  color: #58c8b2;
  text-transform: uppercase; letter-spacing: 3px;
  line-height: 1.2;
  text-align: left;   /* ⚠ always left — right-align looks broken next to left-aligned stat */
  margin-bottom: 12px;
}

/* Hero stat */
.ls-stat { font-family: 'Inter', sans-serif; font-weight: 700; color: #aaff00; line-height: 0.90; margin-bottom: 14px; }
.ls-stat.xl { font-size: 196px; letter-spacing: -4px; }  /* 1 char only: "6" */
.ls-stat.lg { font-size: 148px; letter-spacing: -3px; }  /* 2-3 chars: "6W","82%","POV","10x" */
.ls-stat.md { font-size: 108px; letter-spacing: -2px; }  /* 4+ chars: "~50%","1–2" */

/* Sub-label and note */
.ls-sub  { font-family: 'Satoshi','Inter',sans-serif; font-size: 36px; font-weight: 700; color: #fff; line-height: 1.15; margin-bottom: 14px; }
.ls-note { font-family: 'Satoshi','Inter',sans-serif; font-size: 22px; font-weight: 400; color: #a8a8aa; line-height: 1.5; flex: 1; }
```

---

## §6 Stat Size Classification — JS

```js
/**
 * Returns CSS class for the hero stat in the LEFT-STAT cell.
 * Rule: len ≤ 1 → xl (196px); len ≤ 3 → lg (148px); else → md (108px).
 *
 * ⚠ Common mistake: returning 'xl' for len ≤ 2 makes "6W", "8h", "2W"
 *   render at 196px — oversized and visually inconsistent.
 *   Only single-character numerals ("6") deserve xl.
 */
function statClass(s) {
  if (!s) return 'lg';
  const len = String(s).length;
  if (len <= 1) return 'xl';   // "6" → 196px
  if (len <= 3) return 'lg';   // "6W","82%","POV","10x" → 148px
  return 'md';                  // "~50%","1–2","POV+" → 108px
}

/**
 * Stat class for rows2 inline stats (narrower container, ~230px column).
 * Shorter stats get a smaller size because they sit beside text, not alone.
 */
function statClassR2(s) {
  return String(s).length > 3 ? 'md' : 'xl';
  // xl=88px, md=60px (set on .r2-stat.xl / .r2-stat.md)
}
```

---

## §7 RIGHT-CONTENT Cell Variants

All cells are `position: absolute` within `.sl-rc` (which is `position:absolute; left:720px; top:0` within `.sl-ps`).

### quad4 — 2×2 grid

```
Cell sizes: w=521px  h=287px  (col 2 may be 521-522px for rounding)
Gap: 1px (panel-shell bg shows through as hairline)

Positions within .sl-rc:
  [0,0]: left:1   top:1
  [1,0]: left:524  top:1
  [0,1]: left:1   top:289
  [1,1]: left:524  top:289
```

Cell inner: `padding: 26px`  
Number badge: `font-size: 24px Inter Bold #aaff00`  
Title: `font-size: 27px Satoshi Bold #fff, line-height: 1.2`  
Body: `font-size: 21px Inter #a8a8aa, line-height: 1.50`

### rows3 — 3 equal rows

```
Row size: w=1044px  h≈191px  (last row 188-192px for rounding)
Gap: 1px

Positions:
  row 0: left:1  top:1
  row 1: left:1  top:194
  row 2: left:1  top:387
```

Cell inner: `padding: 18px 32px; display:flex; flex-direction:column; justify-content:center`  
Eyebrow: `16px Inter Bold #58c8b2 uppercase letter-spacing:3px`  
Title: `30px Satoshi Bold #fff`  
Body: `21px Inter #a8a8aa, line-height:1.48`

### rows2 — 2 half-height rows

```
Row size: w=1044px  h≈287px
Gap: 1px

Positions:
  row 0: left:1  top:1
  row 1: left:1  top:289
```

Cell inner: `display:flex; align-items:flex-start; gap:22px; padding:28px 32px`  
Stat column: `width:230px; flex-shrink:0`  
`.r2-stat.xl { font-size: 88px }` / `.r2-stat.md { font-size: 60px }`

### workflow — 4 step rows

```
Row size: w=1044px  h≈143px
Gap: 1px

Positions:
  row 0: left:1  top:1
  row 1: left:1  top:145
  row 2: left:1  top:289
  row 3: left:1  top:433
```

Cell inner: `display:flex; align-items:center; height:100%`  
Step label column: `width:196px; text-align:center; 17px Inter Bold #aaff00 uppercase letter-spacing:2px`  
Divider: `1px × 70% height; background: rgba(255,255,255,0.14)`  
Body: `flex:1; padding:0 28px; 23px Inter #a8a8aa; line-height:1.50`

---

## §8 RAIL — CSS

```css
.sl-rail {
  position: absolute;
  left: 1766px; top: 0;
  width: 154px; height: 1080px;
  display: flex; flex-direction: column;
  align-items: center;
  padding-top: 60px; padding-bottom: 28px;
}

/* Icon logo: lime SVG symbol, h=40px, centered */
.rail-icon { height: 40px; width: auto; display: block; }

/* Rotated label */
.rail-lbl { flex: 1; display: flex; align-items: center; justify-content: center; }
.rail-lbl span {
  display: block;
  font-family: 'Inter', sans-serif; font-size: 17px; font-weight: 500;
  color: rgba(255,255,255,0.38); letter-spacing: 0.5px;
  white-space: nowrap;
  transform: rotate(-90deg);
}

/* Page counter */
.rail-ctr { width: 100%; padding-right: 18px; text-align: right; }
.rail-pg  { display: block; font-family: 'Inter',sans-serif; font-size: 68px; font-weight: 700; color: #aaff00; letter-spacing: -2px; line-height: 1.0; }
.rail-tot { display: block; font-family: 'Inter',sans-serif; font-size: 17px; font-weight: 400; color: #8892a4; margin-top: 2px; }
```

---

## §9 Cover Slide Layout

Cover uses `cover-bg.png` (full-bleed atmospheric), no PANEL SHELL, no RAIL.

```css
.cv-hl {
  position: absolute;
  left: 80px; top: 56px;
  width: 1760px;
  display: flex; justify-content: space-between; align-items: flex-start;
}

.cv-inner {
  position: absolute;
  left: 80px; top: 240px;   /* start at 240 — 3-line hero at 128px fits by ~780px */
  width: 1400px;
}

.cv-eye {
  font-size: 16px; font-weight: 700; color: #aaff00;
  text-transform: uppercase; letter-spacing: 4px;
  margin-bottom: 28px;
}

.cv-h1 {
  font-family: 'Satoshi','Inter',sans-serif;
  font-size: 128px; font-weight: 700;  /* ⚠ was 192px — overflowed at that size */
  line-height: 0.96; letter-spacing: -3px;
  margin-bottom: 40px;
}
/* Split-color: .cv-h1 .w { color:#fff } / .cv-h1 .l { color:#aaff00 } */

.cv-tagline {
  font-size: 28px; font-weight: 400;
  color: rgba(255,255,255,0.60);
  line-height: 1.5; max-width: 760px;
}
```

**Cover vertical fit check at 128px, 3-line hero:**
```
top:240 + eyebrow(16+28)=44 + h1(128×0.96×3=369) + mb:40 + tagline(28×1.5×2=84) ≈ 777px
→ 1080 - 777 = 303px breathing room at bottom ✓
```

---

## §10 Logo — Inline SVG Pattern

**Always inline SVG — never `<img src>` for logos in generated HTML.** `<img>` can fail silently on local file:// URLs with strict CSP, and loses colour control.

```js
// ⚠ Use regex replace, not string literal — attribute order in SVG may vary
const logoAtHeight = (svgStr, h) =>
  svgStr.replace(/width="\d+" height="\d+"/, `height="${h}" width="auto"`);

// Usage in template literal:
`<div class="hl-logo">${logoAtHeight(LOGO_WORDMARK, 42)}</div>`
```

---

## §11 Navigation JS — Full Template

```js
let cur = 1;
const TOTAL = 16; // update per deck

function pad(n) { return String(n).padStart(2,'0'); }

function show(n) {
  if (n < 1 || n > TOTAL) return;
  // aria-hidden management
  const prev = document.querySelector('.sl.active');
  if (prev) { prev.classList.remove('active'); prev.setAttribute('aria-hidden','true'); }
  const next = document.getElementById('sl-' + n);
  next.classList.add('active');
  next.removeAttribute('aria-hidden');
  cur = n;
  // HUD update
  document.getElementById('counter').textContent = pad(n) + ' / ' + pad(TOTAL);
  document.getElementById('prog').style.width = (n / TOTAL * 100) + '%';
  document.getElementById('prevBtn').disabled = n === 1;
  document.getElementById('nextBtn').disabled = n === TOTAL;
}

// Click to advance — guard against double-firing on interactive elements
document.getElementById('deck').addEventListener('click', function(e) {
  if (e.target.closest('a, button')) return;
  show(cur + 1);
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight' || e.key === ' ')        { e.preventDefault(); show(cur + 1); }
  if (e.key === 'ArrowLeft'  || e.key === 'Backspace'){ e.preventDefault(); show(cur - 1); }
  if (e.key === 'Home') { e.preventDefault(); show(1); }
  if (e.key === 'End')  { e.preventDefault(); show(TOTAL); }
  // Slide jump: 1-9 → slides 1-9; 0 → slide 10; F1-F6 → slides 11-16
  if (e.key >= '1' && e.key <= '9' && !e.shiftKey) show(parseInt(e.key));
  if (e.key === '0') show(10);
  const fmap = { F1:11, F2:12, F3:13, F4:14, F5:15, F6:16 };
  if (fmap[e.key]) { e.preventDefault(); show(fmap[e.key]); }
});

// Init
document.querySelectorAll('.sl').forEach(s => s.setAttribute('aria-hidden','true'));
document.getElementById('deck').setAttribute('role','region');
document.getElementById('deck').setAttribute('aria-label','OpenOps Presentation');
show(1);

// Keyboard hint fade
setTimeout(() => document.getElementById('kbhint')?.classList.add('gone'), 4000);
```

---

## §12 Common Failure Modes

| Symptom | Root cause | Fix |
|---------|-----------|-----|
| Subtitle hidden behind title on long-title slides | Title uses `top:` positioning and wraps to 3+ lines | Use `bottom: 72px` clamp on title + `bottom: 28px` on subtitle |
| Cover hero text pushes tagline off-screen | `font-size: 192px` for 3-line hero in 1080px slide | Use 128px max — see §9 vertical fit check |
| "6W" / "8h" stat renders oversized vs other stats | `statClass` threshold `len ≤ 2 → xl` catches 2-char strings | Fixed threshold: `len ≤ 1 → xl`; see §6 |
| Logo disappears or broken on `file://` | `<img src="data:image/svg+xml,...">` or relative path fails | Inline SVG only; see §10 |
| Logo resizing breaks on SVG reformat | `LOGO.replace('width="297" height="80"', ...)` fails if attr order changes | Use regex: `/width="\d+" height="\d+"/` |
| HUD button click also advances the slide | `deck.addEventListener('click', ...)` catches bubbled events | Guard: `if (e.target.closest('a, button')) return` |
| Screen reader reads all 16 slides at once | `display:none` slides still in accessibility tree | Set `aria-hidden="true"` on all `.sl` at init, toggle in `show()` |
| Can't jump to slides 10-16 via keyboard | Only `1-9` keys handled | Add `0 → slide 10`, `F1-F6 → slides 11-16` |
| Eyebrow label (`ls-eye`) looks misaligned | `text-align: right` in a cell where everything else is left-aligned | Use `text-align: left` — right-align is only correct if the design spec explicitly calls for it |
| Cell content overflow (stat too wide) | Large font + long stat string exceeds 718px cell width | `overflow: hidden` on `.sl-ls`; prefer short stat strings (≤3 chars) |

---

## §13 SKILL.md Reference Line

Add to `SKILL.md` step 4b (for HTML deck output):

```
**For HTML slide-deck output:** also `Read` `references/html-deck-recipe.md`.
It contains: exact pixel coordinates for all zones, corrected stat-size
classification logic, logo inlining pattern, navigation JS template with
aria-hidden management, and §12 failure modes validated in production.
```
