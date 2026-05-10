# Customization & Maintenance

This plugin is a snapshot of the OpenOps brand book at a point in time. When the upstream brand changes, you re-extract and repackage.

## File map (what to edit, when)

| If you want to... | Edit this | Then |
|---|---|---|
| Update a token (color, font size, spacing) | `skills/openops-design/references/design.md` | Repackage |
| Add a new component recipe | `skills/openops-design/references/components.md` | Repackage |
| Add a new code example | Drop a standalone file in `skills/openops-design/examples/<category>/` and add one row to `examples/index.md` | Repackage |
| Register a new asset | Drop file in the matching `assets/<subfolder>/` and add one row to `assets/registry.md` | Repackage |
| Replace a logo SVG | `skills/openops-design/assets/logos/<name>.svg` | Repackage |
| Add or replace a logo export | `skills/openops-design/assets/logo-exports/<name>.(svg/png)` | Repackage |
| Add or replace a pictogram | `skills/openops-design/assets/pictograms/pictogram_NN.svg` | Repackage |
| Add or replace a pictogram PNG fallback | `skills/openops-design/assets/pictograms-png/pictogram_NN.png` | Repackage |
| Replace LinkedIn company logo | `skills/openops-design/assets/social/ln-company-logo.jpg` | Repackage |
| Replace email signature | `skills/openops-design/assets/collateral/email-signature.png` | Repackage |
| Change skill triggers / scope | `skills/openops-design/SKILL.md` (frontmatter `description`) | Repackage |
| Change plugin name or version | `.claude-plugin/plugin.json` | Repackage |

> **v4.0 note:** `references/design-figma.md` is now a deprecated stub. All Figma-derived content lives in `design.md`. Don't add new content to the stub — it's there only to redirect anyone looking for the old file path.

## Re-syncing from the upstream brandbook

The upstream source lives at:

```
/Users/davidbudzik/Desktop/OpenOps-design-project/openOps_brandbook/
```

When that updates:

### 1. Re-copy assets

```bash
PLUGIN=/Users/davidbudzik/Desktop/OpenOps-design-project/openops-design
SRC=/Users/davidbudzik/Desktop/OpenOps-design-project/openOps_brandbook

# Logos (5 SVGs)
cp "$SRC/openops-design-system-refined/assets/logos/logos_package/"*.svg \
   "$PLUGIN/skills/openops-design/assets/logos/"

# Pictograms (35 SVGs, lowercase + underscores)
for f in "$SRC/openops-design-system-refined/assets/pictograms/pictogram-svgs/"*.svg; do
  base=$(basename "$f")
  new=$(echo "$base" | tr ' ' '_' | tr '[:upper:]' '[:lower:]')
  cp "$f" "$PLUGIN/skills/openops-design/assets/pictograms/$new"
done

# Backgrounds (8 files)
cp "$SRC/ubuntu/openops_brand_book/assets/backgrounds/"*.{jpg,png} \
   "$PLUGIN/skills/openops-design/assets/backgrounds/"

# Logo exports (12 PNG/SVG files)
cp "$SRC/ubuntu/openops_brand_book/assets/logos/logo-"*.{png,svg} \
   "$PLUGIN/skills/openops-design/assets/logo-exports/"

# LinkedIn company logo and email signature
cp "$SRC/ubuntu/openops_brand_book/assets/logos/ln-company-logo.jpg" \
   "$PLUGIN/skills/openops-design/assets/social/"
cp "$SRC/ubuntu/openops_brand_book/assets/email-signature.png" \
   "$PLUGIN/skills/openops-design/assets/collateral/"

# Pictogram PNG fallbacks (35 files, lowercase + underscores)
for f in "$SRC/ubuntu/openops_brand_book/assets/pictograms/Pictogram "*.png; do
  base=$(basename "$f")
  num=$(printf '%s' "$base" | sed -E 's/Pictogram ([0-9]+)\.png/\1/')
  cp "$f" "$PLUGIN/skills/openops-design/assets/pictograms-png/pictogram_$num.png"
done
```

### 2. Re-extract tokens

If `index.css` or `brand-book.html` changed:

1. Open `openOps_brandbook/openops-design-system-refined/client/src/index.css`.
2. Diff the `:root` blocks against the token tables in `skills/openops-design/references/design.md` (Sections 1.1–1.8).
3. Update any tokens that changed.
4. If the typography scale or spacing rules changed in `brand-book.html`, update `design.md` Sections 2 and 3 accordingly.

### 3. Bump the version

In `.claude-plugin/plugin.json`:

```json
"version": "3.0.1"   // patch — token values updated
"version": "3.1.0"   // minor — new component or recipe added
"version": "4.0.0"   // major — breaking change (e.g. canvas color changes again)
```

### 4. Update the changelog

Append to `docs/changelog.md` describing what changed.

### 5. Repackage

```bash
cd /Users/davidbudzik/Desktop/OpenOps-design-project/openops-design && \
  zip -r /tmp/openops-design.plugin . -x "*.DS_Store" && \
  cp /tmp/openops-design.plugin "/Users/davidbudzik/Library/Application Support/Claude/.../outputs/openops-design.plugin"
```

(Replace the outputs path with whatever Cowork session is open; or just save the `.plugin` to your Desktop and drag into Cowork.)

### 6. Reinstall

In Cowork: uninstall current `openops-design`, then install the new `.plugin` file.

## Validating before you ship

Before repackaging, sanity-check:

1. `.claude-plugin/plugin.json` is valid JSON
2. The `name` field is exactly `openops-design` (kebab-case)
3. `skills/openops-design/SKILL.md` has frontmatter with `name`, `description`, `version`
4. All assets referenced from examples/recipes actually exist
5. No file paths inside the skill content reference the old `Systemic Verdure` workspace folder

```bash
# Quick structural check
PLUGIN=/Users/davidbudzik/Desktop/OpenOps-design-project/openops-design
test -f "$PLUGIN/.claude-plugin/plugin.json" && echo "manifest ✓"
test -f "$PLUGIN/skills/openops-design/SKILL.md" && echo "SKILL.md ✓"
test -f "$PLUGIN/skills/openops-design/references/design.md" && echo "design.md ✓"
echo "logos:       $(ls "$PLUGIN/skills/openops-design/assets/logos" | wc -l)"
echo "logo exports:$(find "$PLUGIN/skills/openops-design/assets/logo-exports" -type f | wc -l)"
echo "pictograms:  $(ls "$PLUGIN/skills/openops-design/assets/pictograms" | wc -l)"
echo "pictogram pngs: $(ls "$PLUGIN/skills/openops-design/assets/pictograms-png" | wc -l)"
echo "backgrounds: $(ls "$PLUGIN/skills/openops-design/assets/backgrounds" | wc -l)"
test -f "$PLUGIN/skills/openops-design/assets/social/ln-company-logo.jpg" && echo "linkedin logo ✓"
test -f "$PLUGIN/skills/openops-design/assets/collateral/email-signature.png" && echo "email signature ✓"
```

Expected: manifest ✓, SKILL.md ✓, design.md ✓, logos 5, logo exports 12, pictograms 35, pictogram pngs 35, backgrounds 8, linkedin logo ✓, email signature ✓.

## Forking the plugin

If you want a variant (say, a "Light" or "Marketing" sub-system):

1. Copy the whole plugin folder to a new name like `openops-marketing`.
2. Change `name` and `description` in `.claude-plugin/plugin.json`.
3. Change the `name` and trigger phrases in `skills/<new-name>/SKILL.md` frontmatter.
4. Edit references and assets to match the variant.
5. Repackage and install — Cowork can run multiple OpenOps-flavored skills side by side as long as the names differ.

## Editing the SKILL.md trigger logic

The `description` field in `SKILL.md` frontmatter controls what fires the skill. Current rule: explicit-only. To open it up to auto-trigger on generic design requests, change the description's "NEVER trigger automatically" line to something like "Trigger on banner / slide / social post requests when the OpenOps brand context is implied."

But — recommendation — keep it explicit. OpenOps style is opinionated. Auto-firing on generic requests will surprise people working on non-OpenOps projects.
