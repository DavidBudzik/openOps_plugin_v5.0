# Render scripts — OpenOps deck pipeline

These scripts turn the HTML slides this skill produces into the file formats the field actually distributes: PNG for screen-share, PPTX for editing, PDF for clean send-out.

The pipeline is intentionally simple — three stages, each one's output is the next one's input.

```
slides/*.html  ──▶  renders/*.png  ──▶  deck.pptx  ──▶  deck.pdf
                Playwright       pptxgenjs       LibreOffice
                render-all.mjs   build-pptx.mjs  convert-to-pdf.mjs
```

## When to use which output

**PNG** is the source of truth for "what the slide looks like." Use it inline in chat, in the deck index thumbnail grid, in Slack previews. Fastest iteration loop — change HTML, re-render, look.

**PPTX** is what the field uses when they need to edit a few specific fields per pitch (customer name, contact, price). It's image-based — every slide is a full-bleed PNG — with editable text-box overlays only on the slides you mark editable in the manifest. Speaker notes on every slide tell the editor where to go for anything bigger.

**PDF** is the clean send-out format. Same content as the PPTX (LibreOffice exports the .pptx including the editable text overlays), but locked. This is what you attach to the customer email.

## Files

| File | Stage | Input | Output |
|---|---|---|---|
| `render.js` | one slide | one `.html` | one `.png` |
| `render-all.mjs` | batch | every `slides/*.html` | every `renders/*.png` |
| `build-pptx.mjs` | assemble | `manifest.json` + `renders/*.png` | one `.pptx` |
| `convert-to-pdf.mjs` | export | one `.pptx` | one `.pdf` |

Drop these into the root of a deck working directory — they expect `./slides/`, `./renders/`, and (for PPTX builds) a `manifest.json` in the same directory.

## Manifest shape (build-pptx.mjs)

```jsonc
{
  "title":   "Capgemini × OpenOps FinOps deck",
  "author":  "Capgemini × OpenOps",
  "company": "OpenOps",
  "subject": "FinOps Automation powered by OpenOps",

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
            { "text": "PREPARED FOR",            "options": { "bold": true, "fontSize": 8,  "color": "$textDim", "charSpacing": 4 } },
            { "text": "\n",                       "options": { "fontSize": 4 } },
            { "text": "[Click to add client]",    "options": { "bold": true, "fontSize": 16, "color": "$text" } }
          ]
        }
      ]
    },
    { "num": "02", "image": "renders/02-stat-hero.png", "html": "slides/02-stat-hero.html" }
  ]
}
```

Coordinate units are inches. Slide size is 13.333 × 7.5 (LAYOUT_WIDE, matches 1920×1080 @ 144 DPI).

`color` strings starting with `$` resolve against the OpenOps token palette: `$bg`, `$bgSecond`, `$bgGlass`, `$green`, `$cyan`, `$text`, `$textDim`, `$textOnAcc`, `$border`. Override any of these in a top-level `colors` object on the manifest if a project needs a tweak.

Anything else in `runs[].options` is passed through to pptxgenjs — `bold`, `italic`, `fontSize`, `fontFace`, `charSpacing`, `underline`, `breakLine`, etc.

## When to add overlays (and when not to)

Overlay text only on slides where a specific field genuinely changes per pitch. Real examples that warrant an overlay:

- Cover slide: customer name field
- Closing slide: consultant contact, signature line
- Pricing slide: the actual numbers (when scope-specific)
- Case-study slot: the customer name on a reference deck

Things that don't warrant an overlay — leave them baked into the image:

- Body copy (edit the HTML)
- Workflow comparison rows (edit the HTML)
- Stat numbers that come from the brief (edit the HTML)
- Anything stylistic (gradients, charts, icons — edit the HTML)

The rule: if the field is "wait, what was the customer's name again?" content, overlay it. If it's content that warrants a designer's eye, leave it in HTML.

## Two-render trick — when an overlay would collide

If the slide already has text where you want an editable overlay (closing slide's consultant contact, for instance), the underlying screenshot still shows the original. Two ways to fix:

1. **Quick fix** — edit the source HTML to make that text invisible (`visibility: hidden` or remove the node) and re-render only that slide. Save the result as `slides/16-next-steps-chrome.png` and reference that in the manifest. The Capgemini deck does this for slide 16.
2. **Proper fix** — add a `?chrome=1` URL parameter handler to the HTML that hides editable nodes when set, then render twice. More elegant for large decks.

For a 16-slide deck, option 1 is fine. For a recurring template, do option 2.

## End-to-end build

From the root of your deck working directory:

```bash
# 1. Install deps once
npm install playwright pptxgenjs
PLAYWRIGHT_BROWSERS_PATH=/tmp/pw-browsers npx playwright install chromium-headless-shell

# 2. Render PNGs from every slide HTML
PLAYWRIGHT_BROWSERS_PATH=/tmp/pw-browsers node render-all.mjs

# 3. Build the PPTX
node build-pptx.mjs deck-manifest.json deck.pptx

# 4. Export to PDF
node convert-to-pdf.mjs deck.pptx
```

Steps 2–4 are the rebuild loop after any HTML edit.

## Caveats

**Fonts.** Inter (free, embeddable) is the safe default for editable overlays — it ships in the OpenOps Google Fonts link in every slide template. Gilroy is commercial; PPT will fall back to whatever the editor's machine has installed. The screenshot still shows the right Gilroy because it's baked in.

**Theme XML.** `pptxgenjs` doesn't expose `theme1.xml` directly, so PPT's color picker shows Office defaults instead of the OpenOps palette. If a deck needs that, add a post-process step that unzips the .pptx, edits `ppt/theme/theme1.xml`, and repacks. Roughly 30 minutes of work.

**Google Slides.** The output sticks to three primitives — rectangles, text boxes, images — which round-trip cleanly. Test before delivering to a customer using Slides.
