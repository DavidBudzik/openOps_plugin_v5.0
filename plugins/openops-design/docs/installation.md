# Installation

## Prerequisites

- Cowork desktop app (any recent version with plugin support)
- The `openops-design.plugin` file (provided alongside this folder)

## Step 1 — Uninstall the previous version

If you already have an older `openops-design` plugin (v3.x Precision Dark, v3.1 Two Canons, or the original v2.0 Systemic Verdure), uninstall it first to avoid two skills with the same trigger phrase competing.

In Cowork:

1. Open Settings → Plugins (or your platform's equivalent plugin manager).
2. Find the existing **openops-design** entry.
3. Click **Uninstall** (or the trash icon).
4. Confirm.

If you're not sure whether you have it: trigger `/openops-design` and look at what loads. If the response references "Systemic Verdure", "navy `#132541`", or "Open Sans + Roboto", you have the old version — uninstall it.

## Step 2 — Install this plugin

1. Locate the `openops-design.plugin` file (Cowork should have presented it as a rich preview in chat after the build, or it may be in your outputs folder).
2. In Cowork's chat, the preview shows the plugin's contents and an **Install** button.
3. Click **Install**.
4. Approve any permission prompts.

The plugin will be extracted into Cowork's managed plugin cache. You don't need to know the path — Cowork handles it.

## Step 3 — Verify

Run a test:

```
/openops-design  banner placeholder check
```

Expected behavior:

- Claude reads `references/design.md` first (you'll see a `Read` tool call to a path inside the plugin)
- The output references `#0f0f14` canvas, Satoshi headings + Inter body, `#aaff00` brand green, and the 6 / 8 / 10 / 15 px radius scale
- The 4 px lime→teal accent line is **NOT** present (removed in v4.0)
- Real logo and pictogram SVGs are loaded from the bundled `assets/` folder

If Claude responds with the old v3.x `#AAFF01` brand green, `#0c0c18` canvas, an accent line, or "Systemic Verdure" navy `#132541`, the install didn't take effect — restart Cowork and verify the old plugin is uninstalled.

## Troubleshooting

### "Skill not triggering"
- The skill is set to **explicit-only**. It won't fire on generic UI requests. You must say "OpenOps style", "OpenOps design", or use `/openops-design`.

### "Two skills with the same name"
- Uninstall the old one (Step 1). Restart Cowork.

### "Plugin file won't install"
- Check the file size — the plugin should be roughly 4–6 MB (assets bundled).
- If Cowork shows "Invalid plugin", verify the file extension is `.plugin` (not `.zip` — sometimes browsers rename on download).

### "Assets not loading in rendered HTML"
- The plugin's `assets/` folder is reachable when Claude is authoring HTML inside the skill's working area. When authoring HTML in your project workspace, you must **copy the asset files** into the project — don't hardcode the plugin's installed path.

## Uninstalling this version

If you want to revert: Settings → Plugins → openops-design → Uninstall. The plugin's bundled assets are removed; your workspace files are untouched.
