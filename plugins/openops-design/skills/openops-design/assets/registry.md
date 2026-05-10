# Asset Registry

Read this to find the right asset or component family. Then use the path directly.
Do not guess asset paths.

---

## Logos — `assets/logos/`

| File | Use | Default? |
|---|---|---|
| `openOps_logo_inline_white.svg` | Horizontal lockup, dark canvas | Yes |
| `openOps_logo_inline.svg` | Horizontal lockup, light canvas | |
| `openOps_logo_icon_white.svg` | Symbol only, dark canvas | |
| `openOps_logo_icon.svg` | Symbol only, light canvas | |
| `openOps_logo_vertical.svg` | Stacked lockup, square formats | |

Size logos by `height` only; `width: auto` always.
Never recolor, rotate, crop, mask, outline, shadow, glow, or apply effects.
Clear space around the logo should be at least `1x` the icon mark height.

### Logo Sizing Scale

```css
img.logo        { display: block; height: 28px; width: auto; flex-shrink: 0; }
img.logo-sm     { height: 20px; width: auto; }
img.logo-lg     { height: 36px; width: auto; }
img.logo-xl     { height: 48px; width: auto; }
img.logo-symbol { height: 40px; width: auto; }
```

---

## Partner Logos — `assets/logos/partners/`

Third-party brand marks for partner cards, customer mentions, and DETAIL slots that name a company. Looked up automatically when Claude composes a partner card or DETAIL slot whose title is a recognised company name.

### Lookup rule (system-wide)

```
slug          = company_name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                → "Anodot" → "anodot"
                → "Google Cloud" → "google-cloud"
                → "HubSpot" → "hubspot"

primary_path  = "assets/logos/partners/" + slug + ".svg"
treatment     = brand colors preserved (no filter, no recolor)
size          = same as ICON slot — floor((0.6 × 1u) / 4) × 4 px
                (48 on slide / square / portrait / poster, 28 on banner, 72 on cover)
position      = inside the partner card or DETAIL slot, above or beside the
                company name. Same position as the ICON slot would otherwise occupy.
```

### When to apply

- **Allowed:** partner cards in PATTERN-SLIDE-CONTENT RIGHT block, customer-mention cards on PATTERN-SLIDE-STATS variants, DETAIL slots whose content is `company-name + role`.
- **Not allowed:** body narrative copy (mentions stay as text), eyebrow / meta strings (no brand inflation), HEADLINE blocks (display type carries the message, logos compete).

### Fallback behaviour (logo not found)

If `assets/logos/partners/<slug>.svg` does not exist:

1. Render the closest topical icon from `assets/icons/svg/` (e.g., `ic-anomaly-management` for monitoring vendors, `ic-allocation` for FinOps platforms, `ic-database` for CRM / data platforms).
2. Add a small visible **`LOGO: TODO`** badge near the company name (Inter 700 / 10 px / 0.18em tracked / `#a8a8aa`, `1px solid rgba(255,255,255,0.18)`, 4-px radius, padding 2 × 6).
3. The badge is intentional design feedback — it tells the user "this slide will look better once `partners/<slug>.svg` is added." The render proceeds; nothing is blocked.
4. When the user later adds the SVG, the same content + same procedure on a re-render automatically swaps the topical-icon + badge for the real logo.

### Naming convention

Files named `<slug>.svg` only. No prefix (`partner-`), no suffix (`-logo`), no white/dark variant — partner brand colors are preserved as-is, so a single SVG per company. Examples:

- `anodot.svg`
- `pelanor.svg`
- `hubspot.svg`
- `google-cloud.svg`
- `aws.svg`

### Adding a new partner logo

1. Drop `<slug>.svg` into `assets/logos/partners/`.
2. SVG should be sized to render cleanly at 48 px (slide default). Aspect ratio is auto-handled — width: auto, height: 48.
3. No code change required. The next render that mentions the partner picks it up automatically.

### Anti-patterns

- Don't put OpenOps logos in this folder. Those live in `assets/logos/`.
- Don't strip brand colors from a partner logo to match OpenOps tokens. Keep partner identity intact.
- Don't substitute partner logos into HEADLINE blocks or narrative body copy. Logos belong in dedicated slots only.
- Don't generate partner logos with image generation tools — only use logos the user has explicitly added (avoids brand liability).

---

## Logo Exports — `assets/logo-exports/`

Use only when a request explicitly asks for the original brandbook export files.
Do not substitute these for the canonical `assets/logos/` SVGs in fresh layouts.

| File | Format | Variant |
|---|---|---|
| `logo-hrz-white.svg` | SVG | Horizontal, white |
| `logo-hrz-white.png` | PNG | Horizontal, white |
| `logo-hrz-dark.svg` | SVG | Horizontal, dark |
| `logo-hrz-dark.png` | PNG | Horizontal, dark |
| `logo-symbol-light.svg` | SVG | Symbol, light |
| `logo-symbol-dark.svg` | SVG | Symbol, dark |
| `logo-symbol-dark.png` | PNG | Symbol, dark |
| `logo-symbol.png` | PNG | Symbol |
| `logo-vrt-white.svg` | SVG | Vertical, white |
| `logo-vrt-white.png` | PNG | Vertical, white |
| `logo-vrt-dark.svg` | SVG | Vertical, dark |
| `logo-vrt-dark.png` | PNG | Vertical, dark |

---

## Icons — `assets/icons/`

Use SVG icons for domain concepts and UI-adjacent marketing graphics.
See `assets/icons/index.md` for the full list.

| Folder | Use |
|---|---|
| `assets/icons/svg/` | Default vector icons |
| `assets/icons/png/16/` | 16px raster fallback |
| `assets/icons/png/32/` | 32px raster fallback |
| `assets/icons/png/64/` | 64px raster fallback |

Use icons as small support graphics. Do not use them as logo replacements.

---

## Disabled Legacy Pictogram Assets

Do not use pictograms in generated OpenOps output.

The folders `assets/pictograms/` and `assets/pictograms-png/` may exist as historical inventory from older brand packages, but they are not part of the active OpenOps marketing system. Do not use them in slides, banners, social posts, web marketing, product mockups, UI icons, backgrounds, textures, or motion.

Use these alternatives instead:

- `assets/component-map.md` for pattern guidance (radial glow, connected dots, ripple spiral, gradients), cards, stats, quotes, process blocks, and UI primitives.
- `assets/icons/svg/` for small semantic symbols.
- `assets/backgrounds/` for approved atmospheric image backgrounds.

---

## Backgrounds — `assets/backgrounds/`

| File | Use |
|---|---|
| `Hero.png` | Existing hero background asset |
| `OpenOps-BG-01.jpg` | Existing OpenOps background asset |
| `bg-01.jpg` | Slide / social canvas variant |
| `bg-02.jpg` | Slide / social canvas variant |
| `bg-03.jpg` | Slide / social canvas variant |
| `bg-05.jpg` | Slide / social canvas variant |
| `bg-06.jpg` | Slide / social canvas variant |
| `bg-07.jpg` | Slide / social canvas variant |
| `ln-banner-bg.jpg` | LinkedIn banner background |
| `zoom-bg.png` | Zoom virtual background; do not regenerate |

`bg-04.jpg` is not bundled. When in doubt, use solid `#0f0f14` plus approved patterns instead of a background image.

---

## Patterns, Components, Deliverables

No exported files — these are built as CSS/SVG/Figma primitives.

Use `assets/component-map.md` for:
- Pattern families (radial glow, connected dots, ripple spiral, gradients) — Figma `108:3`
- Component families (stat cards, quote cards, process cards, typography, layout blocks) — Figma `11:2`
- Deliverable templates (decks, carousels, animated social, banners, case studies) — Figma `158:968`, `158:1168`, `158:1353`

Never use deprecated hexagon grids, brown/earth tones, or star/spark motifs.

---

## Ready-Made Outputs

| File | Use |
|---|---|
| `assets/social/ln-company-logo.jpg` | LinkedIn company logo, 400x400; do not regenerate |

> `assets/collateral/email-signature.png` is not bundled in this version. If you need it, ask the user to supply the file and drop it at `assets/collateral/email-signature.png`.

---

## Integration Logos — `assets/integration-logos/`

Placeholder folder for third-party integration brand marks (e.g., AWS, Datadog, Jira). Currently empty — add files here as needed. Same naming and sizing convention as `assets/logos/partners/`.

---

## Adding A New Asset

1. Drop the file in the appropriate subfolder.
2. Add one row to the matching table above.
3. If it belongs to a reusable design pattern, add it to `component-map.md`.
4. Do not add new pictogram assets unless the active brand direction changes.

## Adding A New Subfolder

1. Create the folder under `assets/`.
2. Add a new section to this file.
3. Add the folder name to the asset path block in `SKILL.md`.
