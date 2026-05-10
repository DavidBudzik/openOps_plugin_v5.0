---
name: openops-design
description: Use when the user says "OpenOps style", "OpenOps design", "OpenOps brand", "openops.com", "OpenOps collateral", "OpenOps web UI", "/openops-design", or asks to create any OpenOps deliverable — LinkedIn banner, slide deck, social post, case-study cover, web page, React component, navbar, CTA band, footer. Also use when the user asks to apply OpenOps visual style to any output or asks what the OpenOps brand colors/fonts/tokens are. Never trigger automatically for generic UI or design tasks unrelated to OpenOps.
allowed-tools: [Read, Write, Edit, Glob, Grep, Bash, WebFetch, mcp__Figma__get_variable_defs, mcp__Figma__get_design_context, mcp__Figma__get_metadata, mcp__Figma__get_screenshot]
---

# OpenOps Design — Brand Baseline Edition

You are producing on-brand OpenOps work. The active source of truth is the purpose-agnostic brand baseline extracted from the Figma file `${user_config.figma_file_id}`, node `4052:41355`.

For marketing asset/component selection, the current reviewed brand-book source is Figma file `OcF8XitcsE3bnUoOp2ZTPT`. Use `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/assets/component-map.md` for deliverable templates, pattern families, and reusable graphic components such as infographics, cards, quotes, headlines, paragraphs, stats, and motion blocks.

## Before producing any output — load the source of truth

`Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/design.md` before composing, generating code, or rendering anything. That file is authoritative and contains:

- Tokens — colors, surfaces, borders, text, accent, and effects
- Typography — Satoshi headings + Inter body
- Spacing — 4-px scale and reusable layout anchors
- Radius — 6 / 8 / 10 / 15 px scale
- Surfaces — panels, rails, glass controls, buttons, glow, icon rules
- Logos and optional bundled assets — with strict logo sizing rules
- Anti-patterns — what NEVER to do
- Workflow checklist

If the user wants a specific format (banner, slide, social post, case-study cover, web page, web component), also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/components.md` for the per-format recipe. For copy-paste code, `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/examples/index.md` and load only the specific example file you need.

**For slide deliverables specifically:** also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/deck-pattern-translucent.md`. That file is the canonical reference for `PATTERN-SLIDE-PANEL` — the plugin-wide default for slide content. It contains the 5 panel sub-grids (A–E), exact pixel measurements, and the per-slide structural recipes pulled from Figma (file `OcF8XitcsE3bnUoOp2ZTPT`). `PATTERN-SLIDE-CONTENT` (cards-on-canvas) is opt-in for technical/internal decks where atmospheric gradient reads as marketing fluff.

**For HTML slide-deck output (`.html` presentation):** also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/html-deck-recipe.md`. That file is the canonical HTML implementation reference — it contains exact pixel coordinates for all PATTERN-SLIDE-PANEL zones (HEADLINE, LEFT-STAT, RIGHT-CONTENT, RAIL, Cover), the corrected stat-size classification JS (`statClass` — single-char only gets xl, not 2-char), logo inlining pattern (regex replace, not string literal), navigation JS template with aria-hidden management, and §12 failure modes validated in a 16-slide production deck. Always use this file instead of improvising layout values.

**For PPTX deliverables (`.pptx` output):** also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/pptx-recipe.md`. The pipeline is **python-pptx via `ooconvert`** (or `python ${CLAUDE_PLUGIN_ROOT}/converter.py`) — NOT pptxgenjs. The recipe provides: zone coordinates in logical px (converter handles EMU), pt font-size table (px ÷ 1.333), `#rrggbb` color map, the `add_shape_layer` extension for semi-transparent glass cells, complete JSON layer templates for every zone and cell variant, cover + content slide skeletons, and §11 failure modes.

**For collateral, slide, or social outputs (NOT product UI):** also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/layout-system.md`. That file defines the Fibonacci Layout System v1.0 — a deterministic block-grammar (sequence `1, 2, 3, 5, 8, 13, 21` on a snap-to-4 base unit) that fixes block sizes and positions before content is written. It contains:

- The base-unit formula (`1u = floor(short_side / div / 4) * 4`, `div = 8` for banners else `13`)
- A locked-in canvas table for the seven supported sizes (1u and grid in `u` precomputed)
- A named pattern library (PATTERN-SQ-A, PATTERN-SLIDE-COVER, PATTERN-BANNER-A, etc.) — pick one, don't compose freshly
- The 5-step generation procedure Claude follows at output time
- A validation checklist that runs before export

Per-format Fibonacci recipes live in `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/components.md` Part D — they map each canvas to its default pattern and the slot-by-slot content rules.

## Core non-negotiables (always apply)

1. **Never distort the logo.** Size by `height` only — width always `auto`. Never recolor, rotate, or apply effects.
2. **Brand green is exactly `#aaff00`.** No substitutes. Not `#AAFF01` (that's the deprecated v3.x value). Not lime, not chartreuse, not "close enough."
3. **Headings use Satoshi; body uses Inter.** Do not use Gilroy or other unapproved display fonts.
4. **Do not use pictograms in generated OpenOps outputs.** Use approved pattern families, gradients, product UI primitives, icons, data visuals, cards, or photography instead.

The v3.x third non-negotiable (mandatory 4 px lime→teal accent line) is **gone in v4.0** — it's no longer part of the brand system. Existing v3.x deliverables that use it become legacy.

## Workflow

1. `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/design.md`.
2. Confirm format with the user — slide / banner / social post / case-study cover / web page / web component / other. Ask only if it's ambiguous.
3. **If slides:** ask the user two questions before generating:
   - **Treatment** — atmosphere + translucent panel (default — sales / customer / commercial decks) or solid-canvas cards (technical / internal). The default is `PATTERN-SLIDE-PANEL`.
   - **Partner logo** — does the deck represent a co-marketing or partner relationship? If yes, the user picks a logo file from `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/assets/logos/partners/` and it sits in the top-right of every slide's HEADLINE 23×5 zone, alongside the version meta.
4. **If collateral / slide / social:** `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/layout-system.md` AND `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/components.md` (Part D for the Fibonacci recipe, Parts A–C for tokens / atmosphere). For slides also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/deck-pattern-translucent.md` (the canonical PATTERN-SLIDE-PANEL reference with the 5 sub-grids). Then `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/assets/component-map.md` to select reusable graphic components. For the full 23-pattern visual catalog, `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/layout-system-playbook.html`. **If product UI:** `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/components.md` Part B only — do not load `layout-system.md` or the playbook, product UI is not on the Fibonacci grid.
4b. **If PPTX output requested:** also `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/references/pptx-recipe.md` — mandatory. Run: `ooconvert deck.json output.pptx` (or `python ${CLAUDE_PLUGIN_ROOT}/converter.py deck.json output.pptx`). PNG logos only — SVG not supported.
5. For collateral / slide / social: follow the 5-step procedure in `layout-system.md` §5 — detect canvas → pick named pattern → compute pixel coordinates → assign content to slots → validate via §6 checklist.
6. For code output: `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/examples/index.md` first, then `Read` only the specific example file you need. Do not load all examples.
7. For assets: `Read` `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/assets/registry.md` to find the right file and usage rules, then use the path directly.
8. Pick the hierarchy, surface pattern, and one green brand signal from `design.md`. The "one green moment" rule (`design.md` §3) and the "one BREATH block" rule (`layout-system.md` §6) apply simultaneously.
9. If the user has a default partner set (`${user_config.default_partner}`), pre-fill it in co-branded deck prompts without asking again.
10. Validate against `design.md` §14 anti-patterns AND `layout-system.md` §6 + §7 anti-patterns before delivering.
11. Render — for collateral, use Playwright at 2× device pixel ratio for retina output. For web product UI, render at 1×.
12. **For reusable deck export:** when the input is an adapted Markdown deck spec, run the packaged exporter from the plugin root:

    ```bash
    node scripts/openops-deck-export.mjs --source path/to/adapted.md --out exports/client-deck
    ```

    It emits `deck.html`, `deck-data.json`, 2× PNG renders, `deck.pptx`, copied assets, and `export-report.md`.
13. **For distribution:** if the deliverable is a deck and the user wants an editable file (PowerPoint, Google Slides) or a clean send-out PDF, run the hybrid pipeline in `examples/scripts/`:

    - `render-all.mjs` — batch HTML → PNG, every slide at 2× DPR
    - `build-pptx.mjs <manifest.json> <out.pptx>` — image-based PPTX with editable text overlays only on per-pitch fields
    - `convert-to-pdf.mjs <out.pptx>` — clean PDF export via LibreOffice

    The principle: collateral is mostly template content plus a few text fields the field edits per pitch. Bake visuals as PNG; overlay editable text only where edits happen. Speaker notes on every slide point editors back to the HTML source. See `examples/scripts/README.md` for the full pattern, manifest schema, and two-render trick.

## Asset paths

All paths are absolute via `${CLAUDE_PLUGIN_ROOT}`:

```
${CLAUDE_PLUGIN_ROOT}/skills/openops-design/
  references/
    design.md                       ← source of truth — READ FIRST
    layout-system.md                ← Fibonacci layout grammar — READ for collateral / slide / social
    layout-system-playbook.html     ← bundled visual playbook (full 23-pattern catalog)
    components.md                   ← per-format recipes (Parts A–C tokens; Part D Fibonacci patterns)
    deck-pattern-translucent.md     ← PATTERN-SLIDE-PANEL canonical reference
    pptx-recipe.md                  ← python-pptx recipe — READ for any .pptx deliverable
    html-deck-recipe.md             ← HTML slide recipe — READ for any .html deck deliverable

  assets/
    registry.md      ← READ THIS to find any asset — do not guess paths
    component-map.md ← marketing deliverable and graphic-component taxonomy
    logos/  logo-exports/  icons/  backgrounds/  social/  collateral/

  examples/
    index.md         ← READ THIS first for any code output
    boilerplate/  collateral/  web-ui/  react/
    scripts/         ← Playwright render + pptxgenjs builder + soffice→PDF pipeline
                      READ scripts/README.md before running the PPTX pipeline

${CLAUDE_PLUGIN_ROOT}/
  converter.py     ← python-pptx renderer
  deck-config.html ← visual deck builder UI (open in browser)
  bin/ooconvert    ← CLI wrapper: ooconvert deck.json output.pptx
  scripts/openops-deck-export.mjs ← adapted Markdown → HTML/PNG/PPTX package exporter
```

When writing output HTML/CSS that references plugin assets, use `${CLAUDE_PLUGIN_ROOT}/skills/openops-design/assets/...` for absolute paths, or copy assets to the user's working directory.

## Restraint

Do not invent tokens, gradients, or fonts. Every value lives in `design.md`. If a user asks for something the system doesn't cover, propose the closest in-system answer and surface the gap explicitly — don't paper over it.

Do not use deprecated systems:
- v3.x Precision Dark brandbook (canvas `#0c0c18`, brand green `#AAFF01`, Inter ExtraBold/Black headings, 4 px accent line, 4/7/12/16 radius ladder) — gone.
- v2.x Systemic Verdure (navy `#132541`, Open Sans + Roboto) — gone since v3.0.
