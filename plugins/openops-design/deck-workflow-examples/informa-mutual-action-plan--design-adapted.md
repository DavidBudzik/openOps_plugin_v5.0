---
name: Informa x OpenOps Mutual Action Plan
version: 1.0
date: 2026-04-15
owner: Sales / Deal Owner
confidentiality: Customer-Shareable
audience: Informa FinOps Lead and OpenOps Deal Owner - joint-edit document
intended_use: 8-slide customer-shareable mutual action plan. Living close plan for Informa and OpenOps, with a best-case FinOpsX June 2026 path and a fallback Q3 reference path.
doc_class: mutual-action-plan
format: multi-slide spec (designer renders as 8-slide HTML/PPTX deck)
slides: 8
customer: Informa
deal_id: 435851761850
ships_with: informa-pov-scope-success-criteria.md

# -- Design system adaptation ------------------------------------------------
design_system: openops-v4.9.0
render_family: pattern-slide-panel
render_ref: LESSONS-LEARNED.md + references/deck-pattern-translucent.md
co_brand:
  primary: openops
  customer: informa
  partner_logo_rail: "No customer logo required for this MAP unless Informa provides an approved white-on-transparent mark. Default rail uses text only: openops · informa."
message_architecture:
  operating_contract: "Two tracks, named owners, honest status."
  primary_forcing_function: "FinOpsX June 22 2026."
  fallback_forcing_function: "Q3 2026 reference moment."
source_status:
  customer_shareable_rule: "All commercial terms and quantified claims must trace back to the attached Pricing Options Memo, ROI 1-Pager, or PoV scope file before customer distribution."
  pending_sources:
    - "3,600 unactioned Cloudability recommendations"
    - "~500-account estate"
    - "conservative realised-savings target from the Informa ROI 1-Pager"
adapted: 2026-05-07
adapted_source: /Users/davidbudzik/Downloads/informa-mutual-action-plan (1).md
---

<!-- =========================================================================
     DESIGN SYSTEM ADAPTED MD - INFORMA x OPENOPS
     =========================================================================

     PATTERN FAMILY: PATTERN-SLIDE-PANEL (customer-shareable MAP)
     See: references/deck-pattern-translucent.md for zone coordinates.
     See: LESSONS-LEARNED.md for production lessons from the commercial build.

     PRESENTATION ROLE
     -----------------
     This is not a marketing deck. It is a working agreement rendered with
     OpenOps presentation polish. The deck must feel operational, precise, and
     editable: dates, gates, owners, and track-switch conditions are the hero.

     BRAND RULE
     ----------
     OpenOps is the visual system. Informa appears in copy and in the rail text
     only unless an approved Informa mark is supplied. Do not introduce Informa
     brand colors, photography, or decorative customer-logo treatments.

     CONTENT RULE
     ------------
     Preserve the MAP's accountability structure. Do not soften hard gates,
     named owners, or track-switch language. Compression is allowed for slide
     fit; removal of operating logic is not.

     CANVAS: 1920 x 1080 px. RAIL: 154 px right. CONTENT: 1766 px wide.
     HEADLINE zone: 1766 x 421 px. PANEL zone: 1766 x 576 px.
     PANEL LEFT: 720 x 576 px. PANEL RIGHT: 1046 x 576 px.

     TOKEN SHORTHAND
       lime   -> #aaff00   body   -> #cfcfd1   amber  -> #e9a333
       cyan   -> #58c8b2   muted  -> #a8a8aa   meta   -> #8892a4
       cell   -> rgba(15,17,22,0.62)    shell -> rgba(255,255,255,0.10)
     ========================================================================= -->

---

## Slide 1 - Cover

**Title:** Informa x OpenOps - Mutual Action Plan
**Headline:** Mutual Action Plan
**Subtitle:** The living close plan for Informa and OpenOps.

**Body:**
- Jointly maintained by the Informa FinOps Lead and the OpenOps Deal Owner
- Best-case path: FinOpsX June 22 2026
- Fallback path: Q3 2026 reference moment

**Design cue:** Cover should feel like an operating document, not a brand splash. Use one lime signal on "Mutual Action Plan"; keep the rest quiet and dark.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: COVER
ref: references/deck-pattern-translucent.md § Cover sub-grid

chrome:
  version_meta: "V.1 · 2026"
  client_rail: "openops · informa"
  page: "01"
  total: "08"
  background: atmos

cover:
  eyebrow: "INFORMA x OPENOPS · MUTUAL ACTION PLAN"
  h1:
    line1: "Mutual"
    line2: "Action Plan"
    lime_word: "Action"
  right_tag: "The living close plan. If this document is out of date, the deal is slipping."
  foot_left: "Informa x OpenOps - mutual action plan"
  foot_right: "Customer-Shareable · v1.0 · 2026-04-15"

green_moment: "H1 word 'Action' in lime"
anti_pattern_checks:
  - Do not render this as a generic marketing cover
  - Do not add Informa colors or logo unless customer-approved
  - Keep the out-of-date warning visible as operating logic
---------------------------------------------------------------------------- -->

---

## Slide 2 - How To Use This Document

**Title:** How to use this document.
**Headline:** Two tracks. Named owners. Honest status.

**Body:**
This is the single source of truth for what needs to happen, by whom, by when, for OpenOps and Informa to reach a signed agreement and a referenceable outcome.

**Numbered list:**
1. **Two tracks.** Best-case aims at FinOpsX June 22 2026; fallback aims at a Q3 2026 reference moment. Both are real plans.
2. **Owners are named.** Every milestone has one named OpenOps owner and one named Informa owner. Team-owned is not allowed.
3. **Status is honest.** Slipping a milestone moves it to risk status; the date does not move silently.

**Highlight:** The three rules are the operating contract for the MAP.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_CHECKLIST

header:
  eyebrow: "OPERATING CONTRACT"
  title: "Two tracks. Named owners. Honest status."

panel:
  type: three_rule_checklist
  columns:
    - num: "01"
      label: "Tracks"
      desc: "Best-case and fallback both stay visible."
    - num: "02"
      label: "Owners"
      desc: "No milestone can be team-owned."
    - num: "03"
      label: "Status"
      desc: "Slips are marked, not hidden."

green_moment: "Three numbered cells use lime numerals only"
---------------------------------------------------------------------------- -->

---

## Slide 3 - Shared Objective

**Title:** §1 · Shared objective.
**Headline:** Turn Cloudability recommendations into realised savings.
**Subtitle:** What success looks like for Informa.

**Body:**

> Informa will deploy OpenOps as the automation execution layer on top of IBM Cloudability, take the 3,600 unactioned cost-optimization recommendations sitting in Cloudability today, and turn them into measurable realised savings - starting with a 4-week pilot on a single representative AWS account, then expanding across the ~500-account estate over Year 1. By FinOpsX June 22 2026, Informa will be a referenceable OpenOps customer with a measured value outcome, a public case study, and a co-presented FinOpsX session. The Year-1 commercial commitment is the recommended path on the Pricing Options Memo. Executive sponsor: the Informa VP Cloud & Infrastructure.

**Highlight:** FinOpsX June 2026 and the Pricing Options Memo path are the two anchors.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_STAT

left_stat:
  eyebrow: "CLOUDABILITY BACKLOG"
  stat: "3,600"
  stat_color: lime
  sub: "recommendations awaiting action"
  note: "Pilot first, then expand across the account estate."
  source_note: "Source required before customer share: Cloudability recommendation count."

right_content:
  type: executive_quote
  quote_role: "Shared objective"
  emphasis_terms:
    - "IBM Cloudability"
    - "4-week pilot"
    - "~500-account estate"
    - "FinOpsX June 22 2026"
    - "Pricing Options Memo"

green_moment: "LEFT-STAT '3,600' (#aaff00)"
---------------------------------------------------------------------------- -->

---

## Slide 4 - The Two Tracks

**Title:** §2 · The two tracks.
**Headline:** Aim at FinOpsX. Keep the fallback honest.
**Subtitle:** This MAP runs two parallel tracks. The best-case path is primary; the Q3 path is ready if timing tightens.

**Cards:**

### Best-case track - FinOpsX June 22 2026

- **End-state:** Pilot signed and converted to production agreement. Case study published. Informa and OpenOps co-presenting at FinOpsX.
- **Gating decision:** Pilot Value Readout signs by 2026-06-02 with a measured realised-savings number against the conservative target.
- **Stay trigger:** Procurement clearance by 2026-04-22; pilot kickoff by 2026-05-05; no integration blockers at Gate 2.

### Fallback track - Q3 2026 reference moment

- **End-state:** Pilot signed and converted post-FinOpsX. Reference moment delivered through a September event, Q3 webinar, or attributed written case study.
- **Gating decision:** Pilot Value Readout by 2026-07-15 with measured realised savings.
- **Switch trigger:** Procurement clearance misses 2026-04-29, pilot kickoff slips past 2026-05-12, or Gate 2 surfaces a material integration blocker.
- **Note:** Same Year-1 commitment and expansion path. Only the FinOpsX-specific reference moment changes.

**Highlight:** The fallback is a real alternative, not an apology.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_TWO_COL

panel:
  type: two_track_cards
  left_card:
    label: "BEST-CASE"
    headline: "FinOpsX June 22 2026"
    tint: neutral
  connector:
    symbol: "+"
    meaning: "both tracks remain active until trigger is known"
  right_card:
    label: "FALLBACK"
    headline: "Q3 2026 reference moment"
    tint: lime_edge_only

green_moment: "Fallback card edge and label only"
anti_pattern_checks:
  - Do not make fallback look like failure
  - Date triggers must remain visible
---------------------------------------------------------------------------- -->

---

## Slide 5 - Milestone Plan - Best-Case Track

**Title:** §3 · Milestone plan - best-case track.
**Headline:** Four dates determine whether FinOpsX happens.
**Subtitle:** Working backwards from FinOpsX June 22 2026. If a milestone slips, activate the fallback protocol.

**Table:**

| # | Milestone | OpenOps owner | Informa owner | Target date | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | Procurement bundle delivered to Informa Technology Procurement | OpenOps Deal Owner | Informa Technology Procurement | 2026-04-17 | 🟡 | Pricing Options Memo + Jumpstart SOW + Support SLA + Company Diligence + Security Trust Pack |
| 2 | 30-min commercial walkthrough call on Route B | OpenOps Deal Owner | Informa FinOps Lead + Technology Procurement | 2026-04-18 | ⬜ | Locks the give-get |
| 3 | Procurement clearance to proceed with PoV scoping | OpenOps Deal Owner | Informa Technology Procurement | 2026-04-22 | ⬜ | Hard gate |
| 4 | PoV scoping workshop runs | OpenOps VP Product | Informa FinOps Lead + Principal Architect + Head of Cloud Platforms | 2026-04-22 | ⬜ | Closes the open scoping items |
| 5 | Pilot kickoff - managed instance live, IAM role provisioned, Cloudability connected | OpenOps VP Product | Informa Principal Architect + FinOps Lead | 2026-05-05 | ⬜ | Hard gate |
| 6 | Mid-pilot checkpoint - approval flow proven end-to-end | OpenOps VP Product | Informa FinOps Lead | 2026-05-19 | ⬜ | Status meeting |
| 7 | Pilot Value Readout - measured realised savings vs conservative target | OpenOps VP Product | Informa FinOps Lead + VP Cloud & Infrastructure | 2026-06-02 | ⬜ | Hard gate |
| 8 | Signature - pilot converts to production agreement; case study draft co-authored | OpenOps Deal Owner + CRO | Informa FinOps Lead + VP Cloud & Infrastructure + Technology Procurement | 2026-06-15 | ⬜ | One week before FinOpsX |
| 9 | FinOpsX - co-presented session, Informa as referenceable customer | OpenOps Deal Owner + Marketing | Informa FinOps Lead | 2026-06-22 | ⬜ | Forcing function |

**Highlight:** Procurement clearance, pilot kickoff, value readout, and signature are the four hard gates.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_TABLE

panel:
  type: milestone_board
  left_brief:
    stat: "04"
    label: "hard gates"
    note: "Clearance, kickoff, readout, signature."
  right_board:
    max_rows: 9
    status_palette:
      pending: meta
      active: amber
      complete: green_tag
      risk: red_tag

green_moment: "Left brief stat only"
---------------------------------------------------------------------------- -->

---

## Slide 6 - Milestone Plan - Fallback Track

**Title:** §4 · Milestone plan - fallback track.
**Headline:** Same outcome. Later reference moment.
**Subtitle:** Activated when procurement clearance misses 2026-04-29, pilot kickoff slips past 2026-05-12, or Gate 2 creates a material integration blocker.

**Table:**

| # | Milestone | OpenOps owner | Informa owner | Target date | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | Procurement bundle delivered to Informa Technology Procurement | OpenOps Deal Owner | Informa Technology Procurement | 2026-04-17 | 🟡 | Same as best-case |
| 2 | Procurement clearance to proceed with PoV scoping | OpenOps Deal Owner | Informa Technology Procurement | by 2026-05-13 | ⬜ | Extended window |
| 3 | PoV scoping workshop runs | OpenOps VP Product | Informa FinOps Lead + Principal Architect + Head of Cloud Platforms | by 2026-05-15 | ⬜ | |
| 4 | Pilot kickoff | OpenOps VP Product | Informa Principal Architect + FinOps Lead | by 2026-05-26 | ⬜ | |
| 5 | Pilot Value Readout - measured realised savings | OpenOps VP Product | Informa FinOps Lead + VP Cloud & Infrastructure | by 2026-07-15 | ⬜ | Hard fallback gate |
| 6 | Signature - pilot converts to production agreement; case study drafted | OpenOps Deal Owner + CRO | Informa FinOps Lead + VP Cloud & Infrastructure + Technology Procurement | by 2026-07-31 | ⬜ | Hard fallback gate |
| 7 | Q3 2026 reference moment - event, webinar, or attributed written case study | OpenOps Deal Owner + Marketing | Informa FinOps Lead | by 2026-09-30 | ⬜ | Fallback forcing function |

**Body:** The fallback track is not a step-down: same Year-1 commercial commitment, same expansion path, same case-study commitment. Only the form of the reference moment changes.

**Highlight:** Fallback dates sit in the post-FinOpsX window, but the commercial end-state is unchanged.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_TABLE

panel:
  type: fallback_milestone_board
  left_brief:
    stat: "Q3"
    label: "reference moment"
    note: "Event, webinar, or attributed written case study."
  right_board:
    max_rows: 7

green_moment: "Left brief 'Q3' only"
---------------------------------------------------------------------------- -->

---

## Slide 7 - Decision Gates and Sign-Offs

**Title:** §5 · Decision gates and sign-offs.
**Headline:** Each gate closes only when both sides sign.
**Subtitle:** Five formal sign-off moments between today and Year-1 go-live.

**Table:**

| Gate | Decision criterion | OpenOps signer | Informa signer | Status | Date signed |
|---|---|---|---|---|---|
| A - Commercial path locked | Pricing Options Memo Route B accepted in principle by procurement | OpenOps Deal Owner | Informa Technology Procurement | ⬜ | |
| B - Scoping workshop signed off | All open PoV scope items closed | OpenOps VP Product | Informa FinOps Lead | ⬜ | |
| C - Pilot kickoff cleared | Managed instance live + IAM role provisioned + Cloudability API key validated + pilot users have access | OpenOps VP Product | Informa Principal Architect | ⬜ | |
| D - Pilot Value Readout | Measured realised savings; approval flow proven; false-positive handling validated | OpenOps Deal Owner | Informa FinOps Lead + VP Cloud & Infrastructure | ⬜ | |
| E - Signature | MSA, DPA, and order form executed | OpenOps CRO | Informa Technology Procurement + VP Cloud & Infrastructure | ⬜ | |

**Highlight:** Five named gates with named signers from both sides.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_TABLE

panel:
  type: signoff_gate_board
  left_brief:
    stat: "5"
    label: "formal gates"
    note: "Both sides sign before a gate closes."
  right_board:
    max_rows: 5

green_moment: "Left brief '5' only"
---------------------------------------------------------------------------- -->

---

## Slide 8 - Risks and Track-Switch Protocol

**Title:** §6 · Risks and the track-switch protocol.
**Headline:** A track switch is a documented event.
**Subtitle:** If a trigger is hit, the MAP version increments, the date stamp changes, and the re-baseline call is scheduled.

**Table:**

| # | Risk | Mitigation owner | Status |
|---|---|---|---|
| 1 | Procurement gates the PoV on commercials being agreed before pilot kickoff | OpenOps Deal Owner | 🟡 - addressed by procurement bundle |
| 2 | FinOpsX June 22 timing tightens as procurement and scoping windows compress | OpenOps Deal Owner + Informa FinOps Lead | 🟡 - addressed by the two-track MAP |
| 3 | Pilot account selection / IAM provisioning friction inside Informa's landing zone | OpenOps VP Product + Informa Principal Architect | ⬜ |
| 4 | Workflow definition disagreement at scoping workshop | OpenOps VP Product + Informa FinOps Lead | ⬜ |

**Body:** If any fallback trigger is met, OpenOps Deal Owner notifies Informa FinOps Lead within 24 hours. Both sides update this MAP to fallback dates and schedule a 30-minute joint call within 5 business days to re-baseline the Q3 reference moment. If the MAP stays on fallback for more than 14 days without a re-baseline call, escalate to OpenOps CRO and Informa VP Cloud & Infrastructure.

**Highlight:** The protocol box is the enforcement mechanism.

<!-- DESIGN SPEC --------------------------------------------------------------
pattern: PANEL_TABLE

panel:
  type: risk_protocol_board
  left_brief:
    stat: "24h"
    label: "notification window"
    note: "Fallback trigger creates a documented MAP update."
  right_board:
    max_rows: 4
  protocol_note:
    placement: "below table or speaker notes if table is dense"
    text: "30-minute re-baseline call within 5 business days; escalation after 14 days without re-baseline."

green_moment: "Left brief '24h' only"
anti_pattern_checks:
  - Do not hide the escalation logic
  - Amber risk status must be legible but not become the primary accent
---------------------------------------------------------------------------- -->
