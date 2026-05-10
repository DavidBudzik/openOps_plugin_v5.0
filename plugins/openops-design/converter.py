#!/usr/bin/env python3
"""
OpenOps HTML → PPTX Converter
Pipeline: JSON deck → python-pptx → .pptx

Usage:
    python converter.py deck.json output.pptx

Schema: see CLAUDE.md and skills/openops-design/references/pptx-recipe.md
"""

import json
import sys
from pathlib import Path

from lxml import etree
from pptx import Presentation
from pptx.oxml.ns import qn
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN


# ---------------------------------------------------------------------------
# Constants — 1920×1080 logical px canvas
# ---------------------------------------------------------------------------
SLIDE_W_PX  = 1920
SLIDE_H_PX  = 1080
SLIDE_W_EMU = 9144000   # 10 inches at 914400 EMU/inch
SLIDE_H_EMU = 5143500   # 5.625 inches


# ---------------------------------------------------------------------------
# Unit helpers
# ---------------------------------------------------------------------------
def px_to_emu(px, axis="x"):
    scale = SLIDE_W_EMU / SLIDE_W_PX if axis == "x" else SLIDE_H_EMU / SLIDE_H_PX
    return Emu(int(px * scale))


def hex_to_rgb(hex_str):
    h = hex_str.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


_ALIGN_MAP = {
    "left":    PP_ALIGN.LEFT,
    "center":  PP_ALIGN.CENTER,
    "right":   PP_ALIGN.RIGHT,
    "justify": PP_ALIGN.JUSTIFY,
}


# ---------------------------------------------------------------------------
# Layer renderers
# ---------------------------------------------------------------------------
def add_text_layer(slide, layer):
    """text layer — maps to add_textbox() (python-pptx 1.x API)."""
    tf = slide.shapes.add_textbox(
        px_to_emu(layer["x"], "x"),
        px_to_emu(layer["y"], "y"),
        px_to_emu(layer["w"], "x"),
        px_to_emu(layer["h"], "y"),
    ).text_frame
    tf.word_wrap = True

    s = layer.get("style", {})
    content = layer.get("content", "")
    lines = content.split("\n")

    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()

        # python-pptx 1.x: p.alignment / p.line_spacing (no paragraph_format)
        p.alignment = _ALIGN_MAP.get(s.get("align", "left"), PP_ALIGN.LEFT)

        line_height = s.get("lineHeight")
        if line_height:
            p.line_spacing = float(line_height)

        run = p.add_run()
        run.text = line
        run.font.size = Pt(s.get("fontSize", 14))
        run.font.bold = s.get("bold", False)
        run.font.italic = s.get("italic", False)
        run.font.name = s.get("fontFamily", "Inter")
        run.font.color.rgb = hex_to_rgb(s.get("color", "#ffffff"))


def add_image_layer(slide, layer, base_dir: Path):
    """image layer — maps to add_picture()."""
    src = layer.get("src", "")
    # Resolve relative to base_dir (deck JSON location or skill assets dir)
    img_path = Path(src)
    if not img_path.is_absolute():
        img_path = base_dir / src
    if not img_path.exists():
        print(f"  [WARN] image not found: {img_path}", file=sys.stderr)
        return
    slide.shapes.add_picture(
        str(img_path),
        px_to_emu(layer["x"], "x"),
        px_to_emu(layer["y"], "y"),
        px_to_emu(layer["w"], "x"),
        px_to_emu(layer["h"], "y"),
    )


def add_shape_layer(slide, layer):
    """
    shape layer — semi-transparent rectangle (OpenOps glass-cell pattern).

    Supports:
      style.fill     — #rrggbb background color
      style.opacity  — 0.0–1.0 written as <a:alpha> in the srgbClr XML node
                       (fore_color.transparency is a no-op for RGB colors in
                        python-pptx, so we inject the alpha element directly)
    """
    sp = slide.shapes.add_shape(
        1,  # MSO_SHAPE_TYPE.RECTANGLE
        px_to_emu(layer["x"], "x"),
        px_to_emu(layer["y"], "y"),
        px_to_emu(layer["w"], "x"),
        px_to_emu(layer["h"], "y"),
    )
    s = layer.get("style", {})

    fill = sp.fill
    fill.solid()
    fill.fore_color.rgb = hex_to_rgb(s.get("fill", "#000000"))

    opacity = float(s.get("opacity", 1.0))
    if opacity < 1.0:
        # python-pptx does not write <a:alpha> for srgbClr via the high-level
        # API — inject it directly into the XML so PowerPoint renders the fill
        # at the correct transparency.
        sp_pr  = sp._element.find(qn('p:spPr'))
        sf     = sp_pr.find(qn('a:solidFill'))
        srgb   = sf.find(qn('a:srgbClr'))
        alpha  = etree.SubElement(srgb, qn('a:alpha'))
        alpha.set('val', str(int(round(opacity * 100000))))

    # No stroke
    sp.line.fill.background()


def add_list_layer(slide, layer):
    """list layer — bullet list via textbox."""
    tf = slide.shapes.add_textbox(
        px_to_emu(layer["x"], "x"),
        px_to_emu(layer["y"], "y"),
        px_to_emu(layer["w"], "x"),
        px_to_emu(layer["h"], "y"),
    ).text_frame
    tf.word_wrap = True

    s = layer.get("style", {})
    items = layer.get("items", [])

    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = _ALIGN_MAP.get(s.get("align", "left"), PP_ALIGN.LEFT)

        run = p.add_run()
        run.text = str(item)
        run.font.size = Pt(s.get("fontSize", 14))
        run.font.bold = s.get("bold", False)
        run.font.name = s.get("fontFamily", "Inter")
        run.font.color.rgb = hex_to_rgb(s.get("color", "#ffffff"))


# ---------------------------------------------------------------------------
# Slide background
# ---------------------------------------------------------------------------
def apply_background(slide, bg, base_dir: Path):
    if not bg:
        return
    bg_type = bg.get("type", "solid")
    if bg_type == "solid":
        from pptx.dml.color import RGBColor as _RGB
        fill = slide.background.fill
        fill.solid()
        fill.fore_color.rgb = hex_to_rgb(bg.get("color", "#000000"))
    elif bg_type == "image":
        src = bg.get("src", "")
        img_path = Path(src) if Path(src).is_absolute() else base_dir / src
        if img_path.exists():
            slide.shapes.add_picture(
                str(img_path), Emu(0), Emu(0),
                Emu(SLIDE_W_EMU), Emu(SLIDE_H_EMU),
            )
        else:
            print(f"  [WARN] background image not found: {img_path}", file=sys.stderr)


# ---------------------------------------------------------------------------
# Main converter
# ---------------------------------------------------------------------------
def convert(json_path: str, output_path: str):
    json_file = Path(json_path).resolve()
    base_dir  = json_file.parent

    with open(json_file) as f:
        deck = json.load(f)

    prs = Presentation()
    prs.slide_width  = Emu(SLIDE_W_EMU)
    prs.slide_height = Emu(SLIDE_H_EMU)
    blank_layout = prs.slide_layouts[6]  # blank layout

    slides = deck.get("slides", [])
    print(f"Converting {len(slides)} slide(s)…")

    for idx, slide_data in enumerate(slides, start=1):
        slide = prs.slides.add_slide(blank_layout)
        slide_id = slide_data.get("id", f"slide_{idx:02d}")
        print(f"  [{idx:02d}] {slide_id}")

        # Slide background (solid color or image)
        apply_background(slide, slide_data.get("background"), base_dir)

        # Layers — rendered bottom-to-top (array order = z-order)
        for layer in slide_data.get("layers", []):
            layer_type = layer.get("type")
            try:
                if layer_type == "text":
                    add_text_layer(slide, layer)
                elif layer_type == "image":
                    add_image_layer(slide, layer, base_dir)
                elif layer_type == "shape":
                    add_shape_layer(slide, layer)
                elif layer_type == "list":
                    add_list_layer(slide, layer)
                else:
                    print(f"    [WARN] unknown layer type '{layer_type}' (id={layer.get('id','-')})",
                          file=sys.stderr)
            except Exception as e:
                print(f"    [ERROR] layer '{layer.get('id','-')}' ({layer_type}): {e}",
                      file=sys.stderr)

    out = Path(output_path)
    prs.save(str(out))
    print(f"\nSaved → {out.resolve()}")


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python converter.py deck.json output.pptx")
        sys.exit(1)
    convert(sys.argv[1], sys.argv[2])
