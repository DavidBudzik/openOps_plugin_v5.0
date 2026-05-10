# OpenOps PPTX Recipe — python-pptx pipeline

**Use this file for every `.pptx` deliverable.**  
Read alongside `design.md` (tokens) and `deck-pattern-translucent.md` (layout intent).

**Pipeline (per CLAUDE.md):**  
`Deck JSON → converter.py → python-pptx → .pptx`

```bash
pip install python-pptx
python converter.py deck.json output.pptx
```

> Do NOT use pptxgenjs for new OpenOps PPTX output — this recipe supersedes the old pptxgenjs reference.

---

## §1 Coordinate system

The JSON uses **logical pixels on a 1920 × 1080 canvas**. The `converter.py` `px_to_emu()` helper converts to EMU automatically — you never write inches or EMU in the JSON.

```python
SLIDE_W_PX, SLIDE_W_EMU = 1920, 9144000   # 10"
SLIDE_H_PX, SLIDE_H_EMU = 1080, 5143500   # 5.625"

def px_to_emu(px, axis="x"):
    scale = SLIDE_W_EMU / SLIDE_W_PX if axis == "x" else SLIDE_H_EMU / SLIDE_H_PX
    return Emu(int(px * scale))
```

**Font sizes in JSON are in points (pt).** The converter calls `Pt(layer["style"]["fontSize"])` — so put the desired pt value, not a px value.

| Figma px | → pt (÷ 1.333) | Use for |
|----------|----------------|---------|
| 120 px | 90 pt | Cover h1, hero stat |
| 67 px | 50 pt | Slide title (HEADLINE) |
| 48 px | 36 pt | Stat sub-label |
| 40 px | 30 pt | |
| 32 px | 24 pt | Subtitle, row title |
| 29 px | 22 pt | Stat sub (ls-sub) |
| 25 px | 19 pt | Row title |
| 22 px | 17 pt | Card title, eyebrow |
| 20 px | 15 pt | Note text |
| 17 px | 13 pt | Card body, row body |
| 16 px | 12 pt | Workflow body |
| 14 px | 11 pt | Eyebrow, rail text |
| 14 px | 10.5 pt | Rail meta |

---

## §2 Brand color map

Colors in JSON are **`#rrggbb`** (no alpha — use opacity separately on shapes).

| Token | #hex | Use |
|---|---|---|
| lime | `#aaff00` | Stats, accents, CTA |
| cyan | `#58c8b2` | Eyebrow labels |
| white | `#ffffff` | Headlines, body |
| muted | `#a8a8aa` | Body copy, descriptions |
| meta | `#8892a4` | Version meta, rail total |
| canvas | `#0f0f14` | Slide canvas fill |
| cell | `#0f1116` | Glass cell fill (use opacity 0.62) |

---

## §3 Zone coordinates (logical px)

Same values as HTML recipe — the converter maps to EMU.

| Zone | x | y | w | h |
|---|---|---|---|---|
| HEADLINE | 0 | 0 | 1766 | 421 |
| PANEL SHELL | 0 | 421 | 1766 | 576 |
| LEFT-STAT cell | 1 | 422 | 718 | 574 |
| RIGHT-CONTENT area | 721 | 422 | 1044 | 574 |
| RAIL | 1766 | 0 | 154 | 1080 |

### RIGHT-CONTENT cell positions (absolute on slide)

**quad4 (2×2):**

| Cell | x | y | w | h |
|---|---|---|---|---|
| top-left | 721 | 422 | 521 | 287 |
| top-right | 1244 | 422 | 521 | 287 |
| bot-left | 721 | 710 | 521 | 286 |
| bot-right | 1244 | 710 | 521 | 286 |

**rows3:** x=721, w=1044, h≈191 each; top: 422, 614, 806  
**rows2:** x=721, w=1044, h≈287 each; top: 422, 710  
**workflow (4 rows):** x=721, w=1044, h≈143 each; top: 422, 566, 710, 854

---

## §4 Assets

> **SVG logos cannot be used in PPTX** (python-pptx limitation — see CLAUDE.md).  
> Always use the pre-exported PNG versions.

| Asset | Path | Usage |
|---|---|---|
| BG image | `assets/backgrounds/OpenOps-BG-01.jpg` | Full-bleed background, all content slides |
| Cover bg | `assets/backgrounds/SLIDE-A-PATTERN-SLIDE-COVER-Mode-2-atmospheric-bg.png` | Cover slide only |
| Logo horizontal (white) | `assets/logo-exports/logo-hrz-white.png` | HEADLINE zone, h=42px |
| Logo icon (lime) | `assets/logo-exports/logo-symbol.png` | RAIL zone top, h=40px |

PNG logos must be pre-exported from `assets/logos/` SVG sources before running the converter. Recommended: `rsvg-convert -h 84 openOps_logo_inline_white.svg > logo-hrz-white.png` (2× for retina).

---

## §5 Converter extension for OpenOps shapes

The base `converter.py` from CLAUDE.md handles `text` and `image`. OpenOps slides need semi-transparent shape fills for the glass panel pattern. Add this renderer:

```python
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE_TYPE
import pptx.oxml.ns as nsmap
from lxml import etree

def hex_to_rgb(hex_str):
    h = hex_str.lstrip("#")
    return RGBColor(int(h[0:2],16), int(h[2:4],16), int(h[4:6],16))

def add_shape_layer(slide, layer):
    """Rectangle with optional semi-transparent fill and no stroke."""
    from pptx.util import Emu
    sp = slide.shapes.add_shape(
        1,  # MSO_SHAPE.RECTANGLE
        px_to_emu(layer["x"], "x"), px_to_emu(layer["y"], "y"),
        px_to_emu(layer["w"], "x"), px_to_emu(layer["h"], "y")
    )
    s = layer.get("style", {})
    # Fill
    fill = sp.fill
    fill.solid()
    fill.fore_color.rgb = hex_to_rgb(s.get("fill", "#000000"))
    # Transparency: opacity 0.62 → transparency 0.38
    opacity = float(s.get("opacity", 1.0))
    fill.fore_color.transparency = round(1.0 - opacity, 4)
    # No stroke
    sp.line.fill.background()
```

Add the dispatch branch in `convert()`:
```python
elif layer["type"] == "shape":
    add_shape_layer(slide, layer)
```

---

## §6 JSON layer templates

### Background layer (every content slide — add first, z=0)

```json
[
  {
    "type": "image",
    "id": "bg",
    "src": "assets/backgrounds/OpenOps-BG-01.jpg",
    "x": 0, "y": 0, "w": 1920, "h": 1080
  }
]
```

### Panel shell layer

```json
{
  "type": "shape",
  "id": "panel-shell",
  "x": 0, "y": 421, "w": 1766, "h": 576,
  "style": { "fill": "#ffffff", "opacity": 0.10 }
}
```

### LEFT-STAT glass cell

```json
{
  "type": "shape",
  "id": "lstat-cell",
  "x": 1, "y": 422, "w": 718, "h": 574,
  "style": { "fill": "#0f1116", "opacity": 0.62 }
}
```

### RIGHT-CONTENT glass cell (example — one quad4 cell)

```json
{
  "type": "shape",
  "id": "cell-00",
  "x": 721, "y": 422, "w": 521, "h": 287,
  "style": { "fill": "#0f1116", "opacity": 0.62 }
}
```

### Logo — HEADLINE zone

```json
{
  "type": "image",
  "id": "logo",
  "src": "assets/logo-exports/logo-hrz-white.png",
  "x": 80, "y": 64, "w": 156, "h": 42
}
```

### Meta text — HEADLINE zone

```json
{
  "type": "text",
  "id": "meta",
  "content": "Capgemini × OpenOps · 2026",
  "x": 998, "y": 54, "w": 684, "h": 32,
  "style": {
    "fontFamily": "Inter", "fontSize": 11, "bold": true,
    "color": "#8892a4", "align": "right"
  }
}
```

### Slide title — HEADLINE zone

```json
{
  "type": "text",
  "id": "title",
  "content": "The FinOps Implementation Gap",
  "x": 80, "y": 148, "w": 1620, "h": 180,
  "style": {
    "fontFamily": "Satoshi", "fontSize": 50, "bold": true,
    "color": "#ffffff", "align": "left", "lineHeight": 1.08
  }
}
```

> ⚠ `fontSize: 50` = 50pt. At the canvas scale this renders as ~67px — correct for content slide titles.

### Subtitle — HEADLINE zone (bottom-anchored)

```json
{
  "type": "text",
  "id": "subtitle",
  "content": "Most FinOps work stops at identification.",
  "x": 80, "y": 356, "w": 1400, "h": 37,
  "style": {
    "fontFamily": "Satoshi", "fontSize": 20, "bold": false,
    "color": "#a8a8aa", "align": "left"
  }
}
```

> Note: `y: 356` places this at `421 - 65 = 356` — equivalent to `bottom: 28px` in HTML. Always calculate from zone bottom, not from logo/title positions.

### Eyebrow — LEFT-STAT

```json
{
  "type": "text",
  "id": "ls-eye",
  "content": "FINOPS INITIATIVES UNIMPLEMENTED",
  "x": 72, "y": 462, "w": 614, "h": 24,
  "style": {
    "fontFamily": "Inter", "fontSize": 11, "bold": true,
    "color": "#58c8b2", "align": "left", "letterSpacing": 3
  }
}
```

### Hero stat — LEFT-STAT

Stat size by character count (apply same logic as HTML `statClass()`):

| Chars | fontSize (pt) | Use for |
|---|---|---|
| 1 char | 147 pt | "6" |
| 2–3 chars | 111 pt | "6W", "82%", "POV", "10x" |
| 4+ chars | 81 pt | "~50%", "1–2" |

```json
{
  "type": "text",
  "id": "ls-stat",
  "content": "82%",
  "x": 72, "y": 498, "w": 614, "h": 200,
  "style": {
    "fontFamily": "Inter", "fontSize": 111, "bold": true,
    "color": "#aaff00", "align": "left", "lineHeight": 0.90
  }
}
```

### Stat sub-label and note — LEFT-STAT

```json
{
  "type": "text", "id": "ls-sub",
  "content": "stall at identification",
  "x": 72, "y": 720, "w": 614, "h": 48,
  "style": { "fontFamily": "Satoshi", "fontSize": 27, "bold": true, "color": "#ffffff", "align": "left" }
},
{
  "type": "text", "id": "ls-note",
  "content": "Engineering priorities · Unclear ownership · Fear of disruption",
  "x": 72, "y": 776, "w": 614, "h": 96,
  "style": { "fontFamily": "Satoshi", "fontSize": 17, "bold": false, "color": "#a8a8aa", "align": "left", "lineHeight": 1.5 }
}
```

### RAIL elements

```json
{
  "type": "image", "id": "rail-icon",
  "src": "assets/logo-exports/logo-symbol.png",
  "x": 1823, "y": 60, "w": 40, "h": 40
},
{
  "type": "text", "id": "rail-label",
  "content": "openops · capgemini",
  "x": 1766, "y": 460, "w": 154, "h": 160,
  "style": { "fontFamily": "Inter", "fontSize": 13, "bold": false, "color": "#a8a8aa", "align": "center" }
},
{
  "type": "text", "id": "rail-pg",
  "content": "02",
  "x": 1766, "y": 918, "w": 136, "h": 100,
  "style": { "fontFamily": "Inter", "fontSize": 51, "bold": true, "color": "#aaff00", "align": "right" }
},
{
  "type": "text", "id": "rail-tot",
  "content": "/16",
  "x": 1766, "y": 1006, "w": 136, "h": 26,
  "style": { "fontFamily": "Inter", "fontSize": 13, "bold": false, "color": "#8892a4", "align": "right" }
}
```

> ⚠ RAIL text rotation (`rotate: -90deg` in CSS) is not directly supported in python-pptx for text boxes. Workaround: render the rotated label as a PNG and use an `image` layer, or omit it (the page counter is the critical element).

---

## §7 Full slide JSON skeleton

A complete content slide (`rows3` variant) — copy and adapt:

```json
{
  "id": "slide_02",
  "template": "content",
  "size": { "w": 1920, "h": 1080 },
  "background": { "type": "solid", "color": "#0f0f14" },
  "layers": [
    { "type": "image", "id": "bg", "src": "assets/backgrounds/OpenOps-BG-01.jpg", "x": 0, "y": 0, "w": 1920, "h": 1080 },
    { "type": "shape", "id": "panel-shell", "x": 0, "y": 421, "w": 1766, "h": 576, "style": { "fill": "#ffffff", "opacity": 0.10 } },
    { "type": "shape", "id": "lstat-cell", "x": 1, "y": 422, "w": 718, "h": 574, "style": { "fill": "#0f1116", "opacity": 0.62 } },
    { "type": "shape", "id": "row0", "x": 721, "y": 422, "w": 1044, "h": 192, "style": { "fill": "#0f1116", "opacity": 0.62 } },
    { "type": "shape", "id": "row1", "x": 721, "y": 615, "w": 1044, "h": 191, "style": { "fill": "#0f1116", "opacity": 0.62 } },
    { "type": "shape", "id": "row2", "x": 721, "y": 807, "w": 1044, "h": 189, "style": { "fill": "#0f1116", "opacity": 0.62 } },

    { "type": "image", "id": "logo", "src": "assets/logo-exports/logo-hrz-white.png", "x": 80, "y": 64, "w": 156, "h": 42 },
    { "type": "text",  "id": "meta", "content": "Partner × OpenOps · 2026", "x": 998, "y": 54, "w": 684, "h": 32,
      "style": { "fontFamily": "Inter", "fontSize": 11, "bold": true, "color": "#8892a4", "align": "right" } },
    { "type": "text", "id": "title", "content": "The FinOps Implementation Gap", "x": 80, "y": 148, "w": 1620, "h": 180,
      "style": { "fontFamily": "Satoshi", "fontSize": 50, "bold": true, "color": "#ffffff", "align": "left", "lineHeight": 1.08 } },
    { "type": "text", "id": "subtitle", "content": "Most FinOps work stops at identification.", "x": 80, "y": 356, "w": 1400, "h": 37,
      "style": { "fontFamily": "Satoshi", "fontSize": 20, "color": "#a8a8aa", "align": "left" } },

    { "type": "text", "id": "ls-eye", "content": "FINOPS INITIATIVES UNIMPLEMENTED", "x": 72, "y": 462, "w": 614, "h": 24,
      "style": { "fontFamily": "Inter", "fontSize": 11, "bold": true, "color": "#58c8b2", "align": "left", "letterSpacing": 3 } },
    { "type": "text", "id": "ls-stat", "content": "82%", "x": 72, "y": 498, "w": 614, "h": 200,
      "style": { "fontFamily": "Inter", "fontSize": 111, "bold": true, "color": "#aaff00", "align": "left", "lineHeight": 0.90 } },
    { "type": "text", "id": "ls-sub", "content": "stall at identification", "x": 72, "y": 720, "w": 614, "h": 48,
      "style": { "fontFamily": "Satoshi", "fontSize": 27, "bold": true, "color": "#ffffff", "align": "left" } },
    { "type": "text", "id": "ls-note", "content": "Engineering priorities · Unclear ownership · Fear of disruption", "x": 72, "y": 776, "w": 614, "h": 96,
      "style": { "fontFamily": "Satoshi", "fontSize": 17, "color": "#a8a8aa", "align": "left", "lineHeight": 1.5 } },

    { "type": "text", "id": "row0-eye", "content": "PRIORITY CONFLICT", "x": 753, "y": 440, "w": 980, "h": 20,
      "style": { "fontFamily": "Inter", "fontSize": 11, "bold": true, "color": "#58c8b2", "align": "left", "letterSpacing": 3 } },
    { "type": "text", "id": "row0-title", "content": "Engineering priorities delay execution", "x": 753, "y": 463, "w": 980, "h": 40,
      "style": { "fontFamily": "Satoshi", "fontSize": 24, "bold": true, "color": "#ffffff", "align": "left" } },
    { "type": "text", "id": "row0-body", "content": "Cost work never makes it to the sprint. Savings identified by FinOps tools sit unactioned for months.", "x": 753, "y": 507, "w": 980, "h": 90,
      "style": { "fontFamily": "Inter", "fontSize": 17, "color": "#a8a8aa", "align": "left", "lineHeight": 1.5 } },

    { "type": "image", "id": "rail-icon", "src": "assets/logo-exports/logo-symbol.png", "x": 1823, "y": 60, "w": 40, "h": 40 },
    { "type": "text", "id": "rail-pg", "content": "02", "x": 1766, "y": 918, "w": 136, "h": 100,
      "style": { "fontFamily": "Inter", "fontSize": 51, "bold": true, "color": "#aaff00", "align": "right" } },
    { "type": "text", "id": "rail-tot", "content": "/16", "x": 1766, "y": 1006, "w": 136, "h": 26,
      "style": { "fontFamily": "Inter", "fontSize": 13, "color": "#8892a4", "align": "right" } }
  ]
}
```

---

## §8 Cover slide JSON skeleton

```json
{
  "id": "slide_01",
  "template": "cover",
  "size": { "w": 1920, "h": 1080 },
  "background": { "type": "solid", "color": "#0f0f14" },
  "layers": [
    { "type": "image", "id": "cover-bg", "src": "assets/backgrounds/SLIDE-A-PATTERN-SLIDE-COVER-Mode-2-atmospheric-bg.png", "x": 0, "y": 0, "w": 1920, "h": 1080 },
    { "type": "image", "id": "logo", "src": "assets/logo-exports/logo-hrz-white.png", "x": 80, "y": 64, "w": 156, "h": 42 },
    { "type": "text", "id": "cv-meta", "content": "Partner × OpenOps · 2026", "x": 1560, "y": 64, "w": 280, "h": 32,
      "style": { "fontFamily": "Inter", "fontSize": 11, "bold": true, "color": "#8892a4", "align": "right" } },
    { "type": "text", "id": "cv-eye", "content": "PARTNER × OPENOPS · FINOPS AUTOMATION", "x": 80, "y": 280, "w": 1400, "h": 28,
      "style": { "fontFamily": "Inter", "fontSize": 13, "bold": true, "color": "#aaff00", "align": "left", "letterSpacing": 4 } },
    { "type": "text", "id": "cv-h1-white", "content": "FinOps\nAutomation.", "x": 80, "y": 316, "w": 1400, "h": 280,
      "style": { "fontFamily": "Satoshi", "fontSize": 96, "bold": true, "color": "#ffffff", "align": "left", "lineHeight": 0.96 } },
    { "type": "text", "id": "cv-h1-lime", "content": "Delivered.", "x": 80, "y": 600, "w": 1400, "h": 140,
      "style": { "fontFamily": "Satoshi", "fontSize": 96, "bold": true, "color": "#aaff00", "align": "left", "lineHeight": 0.96 } },
    { "type": "text", "id": "cv-tagline", "content": "Powered by OpenOps. Delivered by Capgemini.\nReactive reporting becomes proactive efficiency.", "x": 80, "y": 776, "w": 760, "h": 84,
      "style": { "fontFamily": "Satoshi", "fontSize": 21, "color": "#a8a8aa", "align": "left", "lineHeight": 1.5 } }
  ]
}
```

> **Cover h1 vertical fit check at 96pt:** `316 + (96pt×1.333px/pt × 0.96lh × 2lines ≈ 246) + 40gap + (96pt×1.333 × 0.96 × 1line ≈ 123) + 40gap + tagline(84) = 849px` — fits in 1080px ✓

---

## §9 OpenOps limitations within python-pptx

| Feature | python-pptx support | OpenOps workaround |
|---|---|---|
| Semi-transparent fills | ✅ via `fill.fore_color.transparency` | Use §5 `add_shape_layer` — opacity maps directly |
| Background images | ✅ via `add_picture()` full-bleed | Add as first layer, z=0 |
| SVG logos | ❌ | Use PNG exports from `assets/logo-exports/` |
| CSS gradients (bg) | ❌ | Use the pre-rendered JPG/PNG atmospheric backgrounds |
| Rotated text (rail label) | ❌ | Omit rail label text OR pre-render as PNG image layer |
| Border-radius on cells | ❌ | All cells are sharp rectangles — consistent with flat glass design |
| `letterSpacing` | ❌ python-pptx has no direct API | Use word-spacing workaround or omit; tracking is cosmetic |
| Custom fonts (Satoshi) | ⚠ partial | Font must be installed on build machine. Fallback: Inter Bold |
| Split-color headline (cover) | ❌ single text box | Emit as two separate `text` layers: one white, one lime |
| Glass hairline gaps | Implicit | 1px gap between cells = panel-shell color showing through. No explicit gap shape needed — just position cells 1px apart |

---

## §10 Agent workflow for PPTX output

1. `Read` `references/design.md` — tokens  
2. `Read` `references/deck-pattern-translucent.md` — layout intent  
3. `Read` `references/pptx-recipe.md` (this file) — coordinates, JSON templates, pt sizes  
4. Build the deck JSON following the schema in CLAUDE.md and the zone coordinates in §3  
5. Emit one `layers[]` array per slide, ordered **bottom → top** (bg first, text last)  
6. Use the §6 templates as copy-paste starting points — adapt content, keep structure  
7. Run: `python converter.py deck.json output.pptx`  
8. QA: extract text with `python -m pptx.util` or the pptx skill's `extract-text`, check visual with LibreOffice → PDF → `pdftoppm`

---

## §11 Common failure modes

| Symptom | Root cause | Fix |
|---|---|---|
| Font too large/small | `fontSize` in JSON is in pt, not px — easy to mix up | Divide desired px size by 1.333 to get pt value; see §1 table |
| Transparent shape is opaque | `fill.fore_color.transparency` expects `1.0 - opacity`, not `opacity` | Opacity 0.62 → transparency 0.38 |
| Logo invisible | SVG file passed as `src` | Use PNG export from `assets/logo-exports/` — SVG not supported |
| Background not covering slide | Image layer positioned incorrectly | Always `x:0, y:0, w:1920, h:1080`; add it as the very first layer |
| Cover h1 second color missing | Tried to style part of one text box | Use two separate `text` layers at different `y` positions |
| Rotated rail label visible as horizontal | `rotate` is not a supported style key | Pre-render as PNG or omit the label — page counter is sufficient |
| Text overflows its layer box | `h` too small for the font size and line count | Increase `h`; estimate: `lines × fontSize_pt × 1.333 × lineHeight` in px |
| Glass cells appear solid black | `opacity` set on layer but `add_shape_layer` not added to dispatcher | Verify the custom `add_shape_layer` function is wired into `convert()` |
| Satoshi font missing | Not installed on build machine | Install Satoshi system-wide, or substitute Inter Bold for headings |
