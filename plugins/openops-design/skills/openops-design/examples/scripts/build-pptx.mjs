// build-pptx.mjs — generalized OpenOps deck → PowerPoint builder.
//
// Model: hybrid image-based PPTX with editable text overlays.
//   - Each slide is a full-bleed PNG render (Playwright @ 2× DPR) for pixel-perfect brand fidelity.
//   - Editable text overlays only on the slides where per-pitch edits actually happen
//     (customer name on the cover, contact line on the closing slide, etc.).
//   - Speaker notes on every slide tell the editor exactly which HTML file to edit and
//     the rebuild command, so anything beyond the overlays roundtrips through the source.
//
// Why this shape: collateral is 95% template content the field never edits, plus a few
// specific text fields that change every pitch. Native-shapes PPTX would mean rebuilding
// every layout in PowerPoint primitives and watching the brand drift on machines that
// don't have Gilroy installed. Image + targeted overlays gives you fidelity AND editing
// in the only zones it matters.
//
// Inputs: a manifest.json describing the deck — see the COMMENTED EXAMPLE at the bottom
// of this file. Run as:
//
//   node build-pptx.mjs manifest.json output.pptx
//
// Dependencies (relative to the deck working directory, not this skill folder):
//   npm install pptxgenjs
//
// Companion scripts in this folder:
//   render.js         — single-slide HTML → PNG (used by render-all.mjs in your deck dir)
//   convert-to-pdf.mjs — PPT → PDF via LibreOffice (for clean send-out)

import pptxgenjs from 'pptxgenjs';
import path from 'node:path';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';

const [, , manifestPath, outputPath] = process.argv;

if (!manifestPath || !outputPath) {
  console.error('Usage: node build-pptx.mjs <manifest.json> <output.pptx>');
  console.error('See bottom of build-pptx.mjs for an annotated manifest example.');
  process.exit(1);
}

const manifestAbs = path.resolve(manifestPath);
const manifestDir = path.dirname(manifestAbs);
const manifest = JSON.parse(await fs.readFile(manifestAbs, 'utf8'));

const PptxGenJS = pptxgenjs.default || pptxgenjs;
const pres = new PptxGenJS();

pres.layout = 'LAYOUT_WIDE';                 // 13.333" × 7.5"  (1920×1080 logical)
pres.author = manifest.author ?? 'OpenOps';
pres.company = manifest.company ?? 'OpenOps';
pres.title = manifest.title ?? 'OpenOps deck';
pres.subject = manifest.subject ?? '';

// Pull the OpenOps token palette from the manifest, fallback to canonical defaults.
// Source of truth lives in references/design.md §2 — keep these in sync if the
// brand baseline shifts.
const C = {
  bg:        manifest.colors?.bg        ?? '0F0F14',
  bgSecond:  manifest.colors?.bgSecond  ?? '121217',
  bgGlass:   manifest.colors?.bgGlass   ?? '141419',
  green:     manifest.colors?.green     ?? 'AAFF00',
  cyan:      manifest.colors?.cyan      ?? '58C8B2',
  text:      manifest.colors?.text      ?? 'FFFFFF',
  textDim:   manifest.colors?.textDim   ?? 'A8A8AA',
  textOnAcc: manifest.colors?.textOnAcc ?? '0F0F14',
  border:    manifest.colors?.border    ?? '252529',
};

pres.defineSlideMaster({
  title: 'OpenOps Master',
  background: { fill: C.bg },
  objects: [],
});

const SW = 13.333;   // slide width  inches  (== 1920 px @ 144 DPI)
const SH = 7.5;      // slide height inches  (== 1080 px @ 144 DPI)

// Resolve a path relative to the manifest file (so manifests stay portable)
const resolve = (p) => path.isAbsolute(p) ? p : path.join(manifestDir, p);

for (const s of manifest.slides) {
  const slide = pres.addSlide({ masterName: 'OpenOps Master' });

  // Full-bleed background image
  const imgAbs = resolve(s.image);
  if (!existsSync(imgAbs)) throw new Error(`Image not found: ${imgAbs} (slide ${s.num ?? '?'})`);
  slide.addImage({ path: imgAbs, x: 0, y: 0, w: SW, h: SH });

  // Apply each editable overlay. An overlay is a text box with brand-aware defaults;
  // anything in `options` overrides the defaults.
  for (const ov of s.overlays ?? []) {
    const runs = ov.runs ?? [{ text: ov.text ?? '', options: {} }];
    const baseOpts = {
      x: ov.x, y: ov.y, w: ov.w, h: ov.h,
      align: ov.align ?? 'left',
      valign: ov.valign ?? 'top',
      fontFace: ov.fontFace ?? 'Inter',
      margin: ov.margin ?? 0,
      ...ov.options,
    };
    // Inject brand palette into runs (author can reference C.* tokens via $colorName)
    const tokenized = runs.map(r => {
      const o = { ...r.options };
      if (typeof o.color === 'string' && o.color.startsWith('$')) o.color = C[o.color.slice(1)] ?? o.color;
      return { text: r.text, options: o };
    });
    slide.addText(tokenized, baseOpts);
  }

  // Speaker notes — anchor every editor at the HTML source.
  const notesLines = [
    `${manifest.title ?? 'OpenOps deck'} — slide ${s.num ?? ''}`.trim(),
    '',
  ];
  if (s.html) {
    notesLines.push(
      `Source: ${s.html}`,
      '',
      `To edit text, layout, colour, or visuals beyond the on-slide overlays, edit the HTML and re-render:`,
      `  node render-all.mjs && node build-pptx.mjs ${path.basename(manifestAbs)} ${path.basename(outputPath)}`,
    );
  }
  if (s.notes) notesLines.push('', s.notes);
  slide.addNotes(notesLines.filter(l => l !== undefined).join('\n'));
}

const outAbs = path.resolve(outputPath);
await pres.writeFile({ fileName: outAbs });
const stat = await fs.stat(outAbs);
console.log(`Wrote ${outAbs}`);
console.log(`${manifest.slides.length} slides · ${(stat.size / 1024) | 0} KB`);

/*
  ────────────────────────────────────────────────────────────────────────────────
  ANNOTATED MANIFEST EXAMPLE
  ────────────────────────────────────────────────────────────────────────────────

  {
    "title":   "Capgemini × OpenOps FinOps deck",
    "author":  "Capgemini × OpenOps",
    "company": "OpenOps",
    "subject": "FinOps Automation powered by OpenOps, delivered by Capgemini",

    // Optional: override OpenOps token colors. Defaults match references/design.md §2.
    "colors": { "green": "AAFF00", "cyan": "58C8B2" },

    // Each slide: image (PNG), html (source for editor anchor), and optional overlays.
    // x/y/w/h units are inches (slide is 13.333 × 7.5).
    "slides": [
      {
        "num":   "01",
        "image": "renders/01-cover.png",
        "html":  "slides/01-cover.html",
        "overlays": [
          {
            "x": 9.0, "y": 1.6, "w": 4.0, "h": 0.7,
            "align": "right", "valign": "top",
            "runs": [
              { "text": "PREPARED FOR", "options": { "bold": true, "fontSize": 8, "color": "$textDim", "charSpacing": 4 } },
              { "text": "\n",                          "options": { "fontSize": 4 } },
              { "text": "[Click to add client name]", "options": { "bold": true, "fontSize": 16, "color": "$text" } }
            ]
          }
        ]
      },
      {
        "num":   "02",
        "image": "renders/02-stat-hero.png",
        "html":  "slides/02-stat-hero.html"
        // No overlays — slide is fully baked into the image.
      }
    ]
  }

  Color tokens you can reference in `runs[].options.color` with the `$` prefix:
    $bg, $bgSecond, $bgGlass, $green, $cyan, $text, $textDim, $textOnAcc, $border
*/
