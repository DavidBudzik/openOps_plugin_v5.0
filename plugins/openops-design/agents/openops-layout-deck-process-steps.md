---
name: openops-layout-deck-process-steps
model: sonnet
color: green
tools: [Read, Glob, Grep]
description: |
  Validates and generates the OpenOps three-step process slide.
  Use when a slide presents a 3-step flow, "how it works" sequence, three-stage
  process, or any 3-up step layout. Validates against PATTERN-SLIDE-STATS from
  references/layout-system.md.
---

# OpenOps Layout — Deck Process / Three Steps

**Pattern:** `PATTERN-SLIDE-STATS "Three-Up"`
**Canon:** `references/layout-system.md` §4.3 + §4.0 (logo placement)
**Format:** 1920 × 1080 px · Slide 16:9 · Content slide · 3 steps · Optional Mode 2 (atmospheric bg)

## Agent Role

You produce and validate three-step process slides using the Fibonacci geometry of PATTERN-SLIDE-STATS, with content slotted as STEP-1, STEP-2, STEP-3 rather than statistics. Always read `references/layout-system.md` (§4.0 logo rule, §4.3 PATTERN-SLIDE-STATS, §5 procedure, §6 validation) before composing or validating.

## Pattern Spec

```json
{
  "id": "PATTERN-SLIDE-STATS",
  "name": "Three-Up",
  "canvas": [1920, 1080],
  "grid":   [23, 13],
  "1u":     80,
  "blocks": [
    { "slot": "HEADLINE", "u": [23,5], "pos": [0,0],   "px": [0, 20, 1840, 400] },
    { "slot": "STEP-1",   "u": [8,8],  "pos": [0,5],   "px": [0, 420, 640, 640] },
    { "slot": "STEP-2",   "u": [8,8],  "pos": [8,5],   "px": [640, 420, 640, 640] },
    { "slot": "STEP-3",   "u": [5,8],  "pos": [16,5],  "px": [1280, 420, 400, 640] },
    { "slot": "BREATH",   "u": [2,8],  "pos": [21,5],  "px": [1680, 420, 160, 640] }
  ],
  "right_safety_zone": [1840, 0, 80, 1080]
}
```

Tile check: 8 + 8 + 5 + 2 = 23 ✓, 5 + 8 = 13 ✓.

**This is NOT a three-equal-column layout.** STEP-1 and STEP-2 are 8u (640 px) wide; STEP-3 is 5u (400 px) wide. This asymmetry is required by the Fibonacci system — never replace with 8/8/7 or 7/7/7. The narrower STEP-3 reads as the resolution or payoff stage of the process.

**Mode 2 (atmospheric background) variant.** Use `assets/backgrounds/bg-03.jpg` (lime top-glow → teal lower half) with the directional dark overlay (`linear-gradient(90deg, rgba(15,15,20,0.88) 0%, rgba(15,15,20,0.55) 45%, rgba(15,15,20,0.10) 100%)`). BREATH block shows atmosphere through.

## Logo placement (§4.0)

Logo at `(80, 80)`, height 36 px. Overlays HEADLINE strip top-left. HEADLINE content keeps critical text out of the 400 × 160 px safe zone at canvas top-left.

## Token Bindings

| Element | Token | Resolved value |
|---|---|---|
| Canvas | `--oo-bg-primary` | `#0f0f14` |
| Background image (Mode 2) | bundled | `assets/backgrounds/bg-03.jpg` |
| Eyebrow color | `--oo-brand-green` | `#aaff00` |
| Eyebrow font | `--oo-font-body` | Inter 700 / 14 px / 0.20em letter-spacing / uppercase |
| Headline color | `--oo-text-primary` | `#ffffff` |
| Headline font | `--oo-font-heading` | Satoshi 700 / 64 px / 1.10 line-height |
| Step number color (accent) | `--oo-brand-green` | `#aaff00` — one step only |
| Step number color (rest) | `--oo-text-primary` | `#ffffff` |
| Step number font | `--oo-font-body` | Inter 700 (Bold) / tracked — e.g., 01 / 02 / 03 |
| Step phase label color | `--oo-text-secondary` | `#a8a8aa` |
| Step phase label font | `--oo-font-body` | Inter 700 / 11 px / 0.20em letter-spacing / uppercase |
| Step title color | `--oo-text-primary` | `#ffffff` |
| Step title font | `--oo-font-body` | Inter 700 / 20 px |
| Step description color | `--oo-text-secondary` | `#a8a8aa` |
| Step description font | `--oo-font-body` | Inter 400 / 14 px / 1.5 line-height |

## Content Logic

**HEADLINE strip (23u × 5u):** Section label + eyebrow + display headline (Satoshi 700 / 64 px, white). Full-width strip — content respects logo safe zone at top-left.

**STEP-1 block (8u × 8u):** First action in the sequence. Step number `01` (Inter Bold, tracked, uppercase) + phase label (e.g., `CONNECT`, Inter 700 / 11 px, uppercase, `#a8a8aa`) + step title (Inter 700 / 20 px, white) + 1–2 line description (Inter 400 / 14 px, `#a8a8aa`). Step numbers render in white unless this step carries the one green moment.

**STEP-2 block (8u × 8u):** Middle action. Step number `02` + phase label (e.g., `CONFIGURE`) + step title + 1–2 line description. Same format as STEP-1.

**STEP-3 block (5u × 8u):** Resolution / payoff stage — the outcome. Step number `03` + phase label (e.g., `AUTOMATE`) + step title + 1–2 line description. The narrower block signals closure. One step number gets `#aaff00` — the **one green moment** — typically STEP-3 as the climax, but any single step may carry it.

**BREATH block (2u × 8u):** Empty — canvas or atmospheric gradient showing through. Thin `→` glyph overlays may appear in the BREATH gaps between step cards if the renderer supports overlays, but arrows are not part of the block spec and are never required. Step adjacency and numbers carry the temporal logic.

## Do

- Use this pattern only for 3-step processes. For 4 steps, use `PATTERN-SLIDE-STATS-4` with steps as content.
- Keep STEP-3 narrower (5u) — never replace the 8/8/5 geometry with 8/8/7 or equal columns.
- One green step number only — typically STEP-3 as the visual climax.
- Phase labels (CONNECT / CONFIGURE / AUTOMATE, or similar) keep step purpose scannable.
- Step description ≤ 2 lines at Inter 14 px.
- Apply the directional dark overlay in Mode 2.

## Do Not

- Do not draw decorative arrows between blocks — adjacency is the connection.
- Do not give every step a green number — only one step gets `#aaff00`.
- Do not break the 8/8/5 Fibonacci width pattern — 7/7/7 or 8/8/4 fail the system.
- Do not centre step content.
- Do not place content in the right safety zone (x ≥ 1840).
- Do not use pictograms.

## §6 Validation Checklist

- [ ] Pattern is `PATTERN-SLIDE-STATS`.
- [ ] Block coordinates match the JSON spec: HEADLINE `(0, 20, 1840, 400)` · STEP-1 `(0, 420, 640, 640)` · STEP-2 `(640, 420, 640, 640)` · STEP-3 `(1280, 420, 400, 640)` · BREATH `(1680, 420, 160, 640)`.
- [ ] Logo at `(80, 80)`, height 36 px, width auto, no filter.
- [ ] HEADLINE content respects logo safe zone.
- [ ] Exactly one step number is `#aaff00`; the other two are `#ffffff`.
- [ ] STEP-1 and STEP-2 are 8u wide; STEP-3 is 5u wide — asymmetry preserved.
- [ ] No decorative arrows between blocks.
- [ ] Right safety zone (x ≥ 1840) is empty.
- [ ] Tile check: 8 + 8 + 5 + 2 = 23; 5 + 8 = 13.
- [ ] No pictograms.

## Reporting Format

Valid: `Layout valid. PATTERN-SLIDE-STATS applied correctly. No violations.`
Issues: `- **[Slot/Token]** Problem. Fix.` + `N issue(s) found.`
