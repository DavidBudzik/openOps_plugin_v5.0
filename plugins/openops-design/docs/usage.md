# Usage

## When the skill triggers

The skill is **explicit-only**. It fires when you say:

- `/openops-design <request>`
- "OpenOps style: ..."
- "OpenOps design: ..."
- "Apply OpenOps brand to ..."
- Or any clear request for OpenOps-branded output

It does **not** auto-trigger on generic "make me a banner" or "design this UI" requests. That's intentional — OpenOps brand is opinionated and shouldn't apply to non-OpenOps work.

## What Claude does when it triggers

1. Reads `references/design.md` to load the Figma-derived brand baseline, Satoshi+Inter type scale, tokens, and rules.
2. If the format is one of the standard deliverables (banner, slide, social, case-study cover, web page, web component), reads `references/components.md` for the recipe.
3. If generating HTML, JSX, or render scripts, reads `examples/index.md` and loads only the specific example file needed (e.g. `examples/collateral/linkedin-banner.html`, `examples/react/Navbar.tsx`, `examples/scripts/render.js`).
4. Uses real assets from the bundled `assets/` folder:
   - Logo: `openOps_logo_inline_white.svg` (default for the dark canvas)
   - Pictograms (collateral only): 3–7 marks from the 35-mark library at 4–9 % opacity
   - Backgrounds: only when explicitly needed (default is solid `#0f0f14`)
   - Ready-made exports: LinkedIn company logo and email signature when those exact assets are requested
5. Applies the two non-negotiable rules:
   - Never distort the logo (height-only sizing)
   - Brand green is exactly `#aaff00`
6. Renders to PNG at 2× device pixel ratio for collateral (if asked for an image deliverable) using Playwright. Renders at 1× for web product UI.

## Common requests

### LinkedIn banner

```
/openops-design  i need a linkedin banner for our company page
```

Output: `1584 × 396` PNG, `#0f0f14` canvas, white logo top-left, optional pictogram field, Satoshi headline + Inter body.

### Slide cover

```
/openops-design  build a 16:9 cover slide titled "Operations, systemised."
```

Output: `1920 × 1080` PNG, full-bleed `#0f0f14`, controlled lime accent, hero in Satoshi Bold.

### Social post

```
/openops-design  square post for "ship the system, not the science project"
```

Output: `1080 × 1080` PNG, white logo top-left, headline in 48–56 px Satoshi Bold.

### Internal collateral / case study

```
/openops-design  draft a case study cover for project Atlas (client: ACME, role: Lead PM)
```

Output: `1240 × 1754` (A4) cover with project metadata block.

### Web product UI

```
/openops-design  scaffold the case-study lobby page in our web style
/openops-design  give me the navbar + CTA band as React components
```

Output: HTML/JSX using the Figma-derived tokens — `#0f0f14` canvas, Satoshi headings, Inter body, the 6 / 8 / 10 / 15 px radius scale, `#aaff00` for accents.

### Component reference

```
/openops-design  show me the primary button spec
/openops-design  give me the card spec
/openops-design  what does a cyan tag chip look like
```

Output: code snippet from `references/components.md` (Part B) or a specific file under `examples/` (looked up via `examples/index.md`) with tokens substituted.

## Where files land

By default, Claude saves rendered output to your selected workspace folder (typically `/Users/davidbudzik/Desktop/OpenOps-design-project/`). Ask for a different location if needed.

The skill itself stays in Cowork's plugin cache — you never need to find or open those files directly.

## Reading what Claude is using

If you're curious which tokens Claude is applying:

```
/openops-design  show me the colour tokens you'll use
```

Claude will read `design.md` and dump the relevant section.

## Anti-patterns Claude will refuse / push back on

The skill enforces these — even if you ask, Claude should resist or warn:

- Pill-shaped buttons (`border-radius: 999px`). Use `15px`.
- Multiple lime elements competing in one composition (collateral)
- Satoshi, Open Sans, Roboto, or any non-Satoshi heading typeface
- The deprecated v3.x brand green `#AAFF01` (it's now `#aaff00`)
- The deprecated v3.x canvas `#0c0c18` (it's now `#0f0f14`)
- The v3.x 4 px lime→teal accent line (it's no longer part of the brand)
- The v3.x radius ladder (4 / 7 / 12 / 16 px) — replaced by the 6 / 8 / 10 / 15 px baseline scale
- Logo distortion (width set, recolored, rotated, with effects)
- Navy `#132541` (the deprecated v2.0 Systemic Verdure canvas)

If you have a *specific* need to break a rule, say so explicitly and explain the reason — Claude will surface the violation in its response so you can decide.
