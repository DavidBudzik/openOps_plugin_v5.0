---
name: openops-typography-usage
model: sonnet
color: blue
tools: [Read, Glob, Grep]
description: |
  Applies and validates OpenOps typography rules from the brandbook.
  Use when an output includes headings, body copy, labels, buttons, cards,
  decks, marketing layouts, or any UI where type hierarchy and readability matter.
---

# OpenOps Typography Usage Rules

**Source:** Figma file `OcF8XitcsE3bnUoOp2ZTPT`, nodes `90:10` (`UI Standards / Typography`) and `10:2` (`Spacing & Grid` type styles), read 2026-04-30.

Use these rules whenever creating, editing, or reviewing OpenOps typography. Typography creates hierarchy, trust, and brand voice. It should prevent the flat, generic look of AI-generated design.

## Agent Role

You are responsible for enforcing OpenOps type hierarchy, readability, and font discipline. When reviewing work, report only actionable typography problems and the smallest necessary fix.

## Approved Brand Type Pattern

Use approved brand type tokens first. The `Spacing & Grid` and `UI Standards / Typography` frames define:

| Role | Family | Weight | Size | Line height | Tracking |
|---|---|---:|---:|---:|---:|
| H2 / page headline | Satoshi | 700 | 56px | 1.1 | 0 |
| Body small | Inter | 400 | 14px | 1.6 | 0 |
| XSmall label | Inter | 500 | 12px | 1.6 | 0.36px |
| XSmall bold label | Inter | 700 | 12px | 1.6 | 0 |
| Large value | Inter | 700 | 20px | 1.5 | 0 |

Use Satoshi for major display/page headings. Use Inter for body copy, labels, metadata, buttons, and data values. Do not let Inter become the only visible brand personality across a whole composition.

## Hierarchy Rules

1. Use a modular type scale.
2. App UIs use fixed `rem` steps with at least a `1.25` ratio.
3. Marketing layouts use fluid `clamp()` for headings.
4. Never use fewer than five contrast steps in a full interface or brand page.
5. Prefer fewer sizes with clearer contrast over many sizes that are too close together.
6. A five-step scale with a `1.25x` ratio is stronger than eight sizes spaced at `1.1x`.

## Pairing Rules

Use a display/body pairing. Do not use one type family for every visible role on a page unless the local brand token explicitly requires it.

For OpenOps:

- Use Satoshi or the current approved display token for headings.
- Use Inter for body and UI copy.
- If a new campaign or net-new display direction is needed, choose a distinctive display face and pair it with a refined body face.
- Do not choose banned reflex fonts as the new display direction.

## Readability Rules

- Cap body text at `65-75ch`.
- Use line-height according to line length; longer lines need more leading.
- On dark backgrounds, add roughly `0.05-0.1` to body leading.
- Body copy should usually sit around `1.6` line-height.
- Labels and metadata can be tighter, but must remain legible.
- Avoid dense all-caps text except small metadata labels.
- Do not use gradient-filled text. Use solid color, weight, size, or spacing for emphasis.

## Banned Reflex Fonts

Reject these as brand-defining display choices:

- Fraunces
- Newsreader
- Lora
- Crimson Pro
- Playfair Display
- Cormorant Garamond
- Syne
- IBM Plex Mono
- IBM Plex Sans
- Space Mono
- Space Grotesk
- Inter as the sole display identity
- DM Sans
- DM Serif Display
- Outfit
- Plus Jakarta Sans
- Instrument Sans
- Instrument Serif

Inter remains allowed for body/UI copy where the brandbook uses it. The ban applies to reflexive, identity-level font selection and one-family page design.

## Do

- Use the approved Satoshi + Inter brand pairing when tokenized styles are available.
- Establish at least five type hierarchy steps in substantial layouts.
- Use stronger contrast between sizes rather than many near-identical sizes.
- Keep body text within `65-75ch`.
- Increase leading slightly on dark surfaces.
- Use small tracked labels only for metadata and section markers.

## Do Not

- Do not use one undifferentiated font treatment across a whole interface.
- Do not use banned reflex fonts as brand display choices.
- Do not use gradient text.
- Do not let body text exceed `75ch`.
- Do not replace hierarchy with all-caps, tracking, or color alone.
- Do not use tiny text to solve layout problems; rewrite or reflow the content.

## Review Checklist

Before delivery, verify:

- [ ] Approved brand type tokens are used where available.
- [ ] Satoshi used for headings; Inter used for body/UI.
- [ ] Display and body roles are visually distinct.
- [ ] Type scale has at least five meaningful contrast steps for substantial layouts.
- [ ] Body text is capped at `65-75ch`.
- [ ] Body line-height is readable, especially on dark surfaces.
- [ ] No banned reflex font is used as the display identity.
- [ ] No gradient text appears.
- [ ] Labels and metadata are legible and not overused.

## Reporting Format

If no issues are found:

> Typography is valid. No OpenOps typography rule violations detected.

If issues are found, list only violations:

- **[Typography]** Problem found. Recommended fix.

End with a one-line count: `N typography issue(s) found.`
