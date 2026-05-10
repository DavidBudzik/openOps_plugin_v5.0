# Reusable OpenOps Deck Workflow

This plugin separates adaptation from rendering.

## Why

Direct raw-content-to-PPTX generation makes the sales logic and brand choices hard to inspect. The adapted Markdown file is the durable review layer: it captures co-branding, source discipline, slide patterns, and design intent before export.

## Stages

1. Source content
2. Adapted Markdown
3. Structured deck data
4. HTML deck
5. Rendered PNG slides
6. PPTX
7. Export report

## Recommended Command

```bash
node scripts/openops-deck-export.mjs --source path/to/adapted.md --out exports/deck-name
```

## Design Notes

- HTML is the canonical visual source.
- PPTX is image-based for fidelity.
- Speaker notes link each slide to the source files.
- Editable PowerPoint overlays can be added later for specific fields such as client name or contact name.
