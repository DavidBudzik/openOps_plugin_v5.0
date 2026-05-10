# Partner Logos

Third-party brand marks for partner cards, customer mentions, and DETAIL slots.

## Naming

```
<slug>.svg
```

Where `<slug>` = company name lowercased, non-alphanumeric chars replaced with `-`.

Examples:
- `Anodot` → `anodot.svg`
- `Google Cloud` → `google-cloud.svg`
- `HubSpot` → `hubspot.svg`
- `AWS` → `aws.svg`

## Treatment

- Brand colors preserved. Do not white-filter, do not recolor to OpenOps tokens.
- Single SVG per company (no light/dark variants).
- Sized at runtime: `height: 48px` (slide default), `width: auto`.

## When the agent uses these

Per `assets/registry.md` Partner Logos section: when Claude composes a partner card, customer-mention card, or DETAIL slot whose title is a recognised company name, it slugifies the name and looks up `assets/logos/partners/<slug>.svg`.

If found → renders the partner SVG with brand colors preserved.
If not found → renders the closest topical icon from `assets/icons/svg/` plus a small `LOGO: TODO` badge so the gap is visible.

## Adding a new partner

1. Drop `<slug>.svg` into this folder. Both the project-root `assets/logos/partners/` AND the plugin-source `assets/logos/partners/` should carry the file (rsync source → cache after).
2. SVG should render cleanly at 48 px height.
3. No code change required. The next render that mentions the partner picks it up automatically.

## What lives here

(Empty — partners are added per project. Common candidates for the OpenOps deck: `anodot.svg`, `pelanor.svg`, `hubspot.svg`, `aws.svg`, `gcp.svg`, `azure.svg`, `granola.svg`, `fireflies.svg`.)
