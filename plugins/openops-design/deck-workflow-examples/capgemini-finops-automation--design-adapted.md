---
name: Capgemini FinOps Automation powered by OpenOps
version: 1.0
date: 2026-04-15
owner: Partnerships / Sales
confidentiality: Customer-Shareable
audience: Enterprise FinOps and cloud leadership — Capgemini-led accounts
intended_use: 16-slide customer-facing commercial offer deck. Capgemini leads the engagement conversation; OpenOps is the automation platform. Co-branded — OpenOps primary brand, Capgemini logo in the rail.
doc_class: commercial-deck
format: multi-slide spec (designer renders as 16-slide HTML/PPTX deck)
slides: 16

# ── Design system adaptation ──────────────────────────────────────
design_system: openops-v4.9.0
render_family: pattern-slide-panel
render_ref: LESSONS-LEARNED.md + references/deck-pattern-translucent.md
co_brand:
  primary: openops
  partner: capgemini
  partner_logo_rail: "TODO — source Capgemini wordmark PNG (white on transparent, height:32px). Place in the rail partner-logo slot only. Preserve OpenOps icon/page rail chrome. See co-branding note below."
  partner_logo_path: "[PENDING — add to openops-plugin-latest/openops-plugin-v4.9.0/skills/openops-design/assets/logos/partners/capgemini-wordmark-white.png]"
message_architecture:
  division_of_labor: "Capgemini scopes, governs, and lands the change; OpenOps automates the execution path."
  sales_role: "Capgemini leads the account conversation and delivery motion. OpenOps is the automation platform and visual primary."
source_status:
  customer_shareable_rule: "All public statistics and pilot metrics must carry visible or notes-level source attribution before customer distribution."
  pending_sources:
    - "82% FinOps initiatives unimplemented"
    - "83% CIOs overshoot cloud budgets"
    - "4.1 average FinOps tools per enterprise"
    - "90% efficiency gain in Capgemini pilot"
    - "~50% manual effort reduction in Capgemini pilot"
    - "72 hours to under 8 hours anomaly-response result"
adapted: 2026-05-07
adapted_source: openops-plugin-v4.9.0/
---

<!-- ═══════════════════════════════════════════════════════════════════
     DESIGN SYSTEM ADAPTED MD — CAPGEMINI × OPENOPS
     ═══════════════════════════════════════════════════════════════════

     PATTERN FAMILY: PATTERN-SLIDE-PANEL (long-form commercial)
     See: references/deck-pattern-translucent.md for zone coordinates.
     See: LESSONS-LEARNED.md for the 14 production lessons from the
     18-slide commercial build.

     CO-BRANDING RULE
     ─────────────────
     OpenOps is the BRAND PRIMARY. Every slide uses the full OpenOps
     design system (dark canvas, #aaff00 lime, Satoshi/Inter).
     Capgemini appears ONLY as a white partner logo in the rail partner slot
     and as text in the commercial narrative. Do not create Capgemini-branded
     layouts, color accents, dividers, or icon treatments.
     The rail page counter uses the lime rail-page-number treatment.
     Capgemini wordmark must be white-on-transparent PNG (never color).
     Do NOT introduce Capgemini brand colors (blue, red) anywhere.

     NARRATIVE DIVISION OF LABOR
     ───────────────────────────
     Capgemini scopes, governs, and lands the change.
     OpenOps automates the execution path.

     SOURCE DISCIPLINE
     ─────────────────
     This is customer-shareable. Any quantified claim must either show a
     small muted source footnote on-slide or appear in notes with a named
     source before handoff. Pending proof points are called out per slide.

     CANVAS: 1920 × 1080 px. RAIL: 154 px right. CONTENT: 1766 px wide.
     HEADLINE zone: 1766 × 421 px (top). PANEL zone: 1766 × 574 px (bottom).
     PANEL LEFT: 718 × 574 px. PANEL RIGHT: 1047 × 574 px.

     TOKEN SHORTHAND
       lime   → #aaff00   body   → #cfcfd1   amber  → #e9a333
       cyan   → #58c8b2   muted  → #a8a8aa   meta   → #8892a4
       cell   → rgba(15,17,22,0.62)    shell → rgba(255,255,255,0.10)
     ═══════════════════════════════════════════════════════════════════ -->


---

## Slide 1 — Cover

**Title:** Capgemini FinOps Automation
**Headline:** Powered by OpenOps. Delivered by Capgemini.

**Body:**
- Reactive reporting becomes proactive efficiency
- Built for FinOps, ready for production

**Design cue:** OpenOps primary design system. Capgemini appears as the delivery partner in copy and as a white partner logo in the rail only. Hero image or atmospheric operations visual must stay within the OpenOps dark/lime/cyan system.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: COVER
ref: references/deck-pattern-translucent.md § Cover sub-grid

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING capgemini-wordmark-white.png]"
  page: "01"
  total: "16"
  background: atmos

cover:
  eyebrow: "CAPGEMINI × OPENOPS · FINOPS AUTOMATION"
  eyebrow_color: lime
  eyebrow_font: "Inter 700 15px uppercase tracking:4px"

  h1:
    line1: "Powered by OpenOps."
    line2: "Delivered by Capgemini."
    lime_word: "OpenOps."              # lime on OpenOps as the platform brand signal
    font: "Satoshi 900 88px line-height:1.0 tracking:-3px"
    max_lines: 2

  right_tag: "Reactive reporting becomes proactive efficiency. Built for FinOps, ready for production."
  right_tag_font: "Satoshi 500 21px line-height:1.55 rgba(255,255,255,0.74)"
  right_tag_padding_top: 32px

  foot_left: "Capgemini FinOps Automation — powered by OpenOps"
  foot_right: "Customer-Shareable · 2026"
  foot_font: "Inter 500 14px meta-color uppercase tracking:2px"

layout:
  cv_left_flex: 1.55
  cv_right_flex: 1
  column_gap: 80px

green_moment: "H1 lime word 'OpenOps.' (#aaff00)"

co_brand_note: |
  This is the ONE place both brand names appear side-by-side.
  On all other slides OpenOps logo is the only wordmark in the content area.
  Capgemini wordmark lives in the rail partner slot only.
  Brand hierarchy: OpenOps is visual primary; Capgemini is delivery partner.

anti_pattern_checks:
  - Capgemini brand colors (blue #0070AD or red) must NOT appear anywhere
  - OpenOps lime #aaff00 — NOT Capgemini's colors
  - Capgemini wordmark is white PNG only in rail — NOT in cover H1 color treatment
  - Do not describe Slide 1 as Capgemini-primary in visual direction
──────────────────────────────────────────────────────────────────── -->

---

## Slide 2 — The FinOps Implementation Gap

**Title:** The FinOps Implementation Gap
**Headline:** Most FinOps work stops at identification.

**Body:**
- 82% of FinOps initiatives go unimplemented
- Engineering priorities delay execution
- Unclear resource ownership blocks action
- Fear of disruption stalls progress
- You already know what's wrong
- The gap is what to do next

**Design cue:** Giant "82%" stat dominating the slide. Use three approved OpenOps operational marks beneath the stat for priorities, ownership, and risk. Add a muted source footnote or speaker-note source before customer handoff.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_STAT
ref: references/deck-pattern-translucent.md § LEFT-STAT + RIGHT-CONTENT sub-grid A

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "02"
  total: "16"
  background: atmos

header:
  eyebrow: "THE FINOPS IMPLEMENTATION GAP"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Most FinOps work stops at identification."
  title_font: "Satoshi 700 72px line-height:1.05 white tracking:-2px"
  layout: single_line                       # 7-word headline — single line treatment

left_stat:
  eyebrow: "UNIMPLEMENTED"
  eyebrow_color: cyan
  stat: "82%"
  stat_class: xl                            # 3 chars — but % symbol makes it effectively 2 visual units
  stat_size_override: "160px"              # xl override for 3-char stat — still hero size
  stat_color: lime
  sub: "of FinOps initiatives go unimplemented"
  sub_font: "Inter 700 28px white line-height:1.3"
  note: "Engineering priorities · unclear ownership · fear of disruption"
  note_font: "Inter 500 18px muted"
  source_note:
    text: "Source required before customer share: 82% unimplemented FinOps initiatives."
    font: "Inter 400 12px muted"
    position: "bottom-left, below note"

right_content:
  type: prose_bullets
  cell_class: "rc-body"
  items:
    - "Engineering priorities delay execution"
    - "Unclear resource ownership blocks action"
    - "Fear of disruption stalls progress"
    - "You already know what's wrong"
    - "The gap is what to do next"
  item_font: "Inter 400 20px/1.55 body-color"
  item_prefix: "—"                          # em-dash leads, NO bullet circles
  item_prefix_color: lime

  accent_block:
    text: "Organizational execution is the bottleneck."
    font: "Satoshi 700 28px white"
    position: "bottom of right cell, above cell padding"

green_moment: "LEFT-STAT '82%' (#aaff00)"

anti_pattern_checks:
  - stat_size_override needed: xl class gives 188px which crowds 3-char stat — cap at 160px
  - em-dash item leads (—) in lime — NO bullet circles
  - Accent block distinguishes this slide from Slide 3: org execution gap, not tool overload
  - Customer-shareable source required for 82% before final export
──────────────────────────────────────────────────────────────────── -->

---

## Slide 3 — Why Tools Alone Aren't Enough

**Title:** Why Tools Alone Aren't Enough
**Headline:** Awareness is cheap. Action is hard.

**Body:**
- Average enterprise runs 4.1 FinOps tools
- Each produces its own recommendation feed
- Backlogs grow faster than teams execute
- 83% of CIOs overshoot cloud budgets
- Toolchain fragmentation creates a recommendation backlog
- More dashboards do not create action ownership

**Design cue:** A diagram showing four neutral tool-name chips feeding into a single "backlog" that overflows. Counter shows recommendations growing. Do not use vendor-color logo treatments.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_STAT
ref: references/deck-pattern-translucent.md § LEFT-STAT + RIGHT-CONTENT sub-grid A

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "03"
  total: "16"
  background: atmos

header:
  eyebrow: "WHY TOOLS ALONE AREN'T ENOUGH"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Awareness is cheap. Action is hard."
  title_font: "Satoshi 700 72px line-height:1.05 white tracking:-2px"
  layout: single_line

left_stat:
  eyebrow: "CIOs OVER BUDGET"
  eyebrow_color: cyan
  stat: "83%"
  stat_size_override: "160px"
  stat_color: lime
  sub: "of CIOs overshoot their cloud budget"
  sub_font: "Inter 700 28px white line-height:1.3"
  note: "Average enterprise runs 4.1 FinOps tools — backlogs grow faster than teams execute"
  note_font: "Inter 500 18px muted"
  source_note:
    text: "Sources required before customer share: 83% CIO budget overshoot; 4.1 tools average."
    font: "Inter 400 12px muted"
    position: "bottom-left, below note"

right_content:
  type: diagram_overflow
  cell_class: "rc-diagram"

  diagram:
    type: funnel_overflow
    sources: ["Cloudability", "Compute Optimizer", "Azure Advisor", "Cost Explorer"]
    source_font: "Inter 600 14px meta"
    funnel_label: "BACKLOG"
    funnel_label_font: "Inter 700 20px amber"
    overflow_note: "Recommendations grow. Teams don't."
    overflow_color: amber

  key_stat:
    value: "4.1"
    label: "avg FinOps tools per enterprise"
    value_font: "Satoshi 900 64px lime"
    label_font: "Inter 500 16px muted"
    position: "below diagram"

green_moment: "LEFT-STAT '83%' (#aaff00) + diagram key stat '4.1' in lime"

  anti_pattern_checks:
  - Two lime elements on this slide — '83%' (hero) and '4.1' (diagram) — acceptable: both in separate bounded zones
  - BACKLOG label is AMBER (problem/alert signal) — NOT lime
  - Diagram sources use meta-color text — not competing with lime
  - Keep this slide about toolchain overload; Slide 2 owns the organizational execution gap
  - Customer-shareable sources required for 83% and 4.1 before final export
──────────────────────────────────────────────────────────────────── -->

---

## Slide 4 — Capgemini + OpenOps: The Combined Proposition

**Title:** Capgemini + OpenOps
**Headline:** Expertise plus automation equals executed savings.

**Body:**
- Capgemini scopes, governs, and lands the change
- OpenOps automates the execution path with a human in the loop
- Workflows integrate with your existing tools
- Recommendations become actions, not backlog
- Rapid ROI — results seen in days

**Design cue:** Two-column layout. Left: "Capgemini" as neutral delivery/governance cell. Right: "OpenOps" as lime-tinted automation platform cell. Middle: a white plus sign or merge indicator. Use approved OpenOps marks only; no generic consulting iconography.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_TWO_COL
ref: references/deck-pattern-translucent.md § LEFT-STAT + RIGHT-CONTENT sub-grid B (two-panel split)

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "04"
  total: "16"
  background: atmos

header:
  eyebrow: "THE COMBINED PROPOSITION"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Expertise plus automation equals executed savings."
  title_font: "Satoshi 700 64px line-height:1.05 white tracking:-2px"
  layout: single_line

panel:
  type: two_column_cards
  gap: 24px

  left_card:
    label: "CAPGEMINI"
    label_font: "Inter 700 14px meta uppercase tracking:3px"
    label_color: meta
    headline: "FinOps expertise"
    headline_font: "Satoshi 700 36px white"
    items:
      - "Scopes the opportunity and success KPIs"
      - "Governs approvals, risk, and stakeholder alignment"
      - "Lands the change across FinOps, engineering, and finance"
    item_font: "Inter 400 18px body"
    item_prefix: "—"
    bg: "rgba(255,255,255,0.04)"
    border: "rgba(255,255,255,0.10)"
    corner_label: "STRATEGY + DELIVERY"

  connector:
    symbol: "+"
    font: "Satoshi 900 72px white"
    position: center_between_cards

  right_card:
    label: "OPENOPS"
    label_font: "Inter 700 14px lime uppercase tracking:3px"
    label_color: lime
    headline: "Automation execution"
    headline_font: "Satoshi 700 36px white"
    items:
      - "Automates the execution path with human approval"
      - "Integrates with existing FinOps, ITSM, and messaging tools"
      - "Turns recommendations into logged, owned actions"
    item_font: "Inter 400 18px body"
    item_prefix: "—"
    bg: "rgba(170,255,0,0.04)"
    border: "rgba(170,255,0,0.18)"
    corner_label: "PLATFORM + EXECUTION"
    corner_label_color: lime

  bottom_stat:
    value: "Capgemini lands the change. OpenOps runs the execution path."
    font: "Satoshi 700 28px white"
    sub: "Rapid ROI — validated in 6-week PoV"
    sub_font: "Inter 400 18px muted"
    position: "below cards, centered"

green_moment: "OpenOps card lime tint + lime label — bounded zone"

anti_pattern_checks:
  - Capgemini card is meta/white — NO Capgemini brand colors
  - OpenOps card gets the lime tint (product identity) — Capgemini card is neutral white-glass
  - Connector '+' symbol is white — NOT lime
  - Capgemini role is concrete delivery/governance, not generic consulting-strength language
──────────────────────────────────────────────────────────────────── -->

---

## Slide 5 — How It Works

**Title:** The Workflow Pattern
**Headline:** Trigger. Enrich. Human approval. Execute.

**Body:**
- A trigger fires from your existing tools
- We enrich with business context automatically
- The owner gets a notification with options
- Human approval sits in your messaging tool
- The action executes through existing change control
- Every step is logged and auditable

**Design cue:** Horizontal workflow diagram: Cloudability icon → OpenOps gear → Slack/Teams icon → Green approval button → Change executed → Audit log. Emphasize the human approval step visually.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_PROCESS
ref: references/deck-pattern-translucent.md § RIGHT-CONTENT diagram cell

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "05"
  total: "16"
  background: atmos

header:
  eyebrow: "THE WORKFLOW PATTERN"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Trigger. Enrich. Human approval. Execute."
  title_font: "Satoshi 700 72px line-height:1.05 white tracking:-2px"
  layout: single_line

panel:
  type: process_diagram_full
  cell_class: "rc-process"

  steps:
    - id: "01"
      label: "Trigger"
      desc: "Fires from existing tools (Cloudability, Cost Explorer, Advisor)"
      icon: "recommendation-icon"
      connector: "→"

    - id: "02"
      label: "Enrich"
      desc: "Business context added automatically — owner, account, risk level"
      icon: "openops-gear"
      connector: "→"

    - id: "03"
      label: "Notify"
      desc: "Owner gets notification with options in their messaging tool"
      icon: "teams-slack-icon"
      connector: "→"
      highlight: true                       # human approval step — lime ring accent
      highlight_label: "HUMAN IN THE LOOP"
      highlight_label_color: lime
      highlight_ring: "rgba(170,255,0,0.22) border 2px"

    - id: "04"
      label: "Execute"
      desc: "Action executes through existing change control — every step logged"
      icon: "checkmark-icon"
      connector: null

  step_id_font: "Inter 700 13px meta uppercase"
  step_label_font: "Satoshi 700 24px white"
  step_desc_font: "Inter 400 16px muted"
  connector_color: "rgba(255,255,255,0.20)"
  step_bg: "rgba(255,255,255,0.04)"
  step_border: "rgba(255,255,255,0.10)"
  step_width: "220px"
  step_gap: "24px"

  footer_note:
    text: "Every action is logged, owned, and auditable."
    font: "Inter 600 16px cyan"

green_moment: "Step 03 lime ring — 'HUMAN IN THE LOOP' label (#aaff00)"

anti_pattern_checks:
  - Only Step 03 (human approval) gets the lime highlight — the differentiating feature
  - Step IDs in meta-color — NOT lime (save lime for the highlight)
  - connector arrows in rgba white — NOT lime
──────────────────────────────────────────────────────────────────── -->

---

## Slide 6 — Proven in Practice

**Title:** Proven in Practice
**Headline:** Built and validated in our own environment.

**Body:**
- Six-week pilot in Capgemini's own environment
- We built and validated the workflows ourselves
- 90% efficiency for the targeted workflow classes
- Manual effort cut by roughly half
- Waste-removal workflow tested end-to-end and confirmed
- Every action logged, owned, and auditable

**Design cue:** Bold "90%" as the lead figure with a small scoping caption underneath: *"For reporting, cost-optimisation opportunities, budget breaches and anomaly handling."* Secondary stat block: "~50% manual effort reduction." Use an OpenOps-style product/process visual rather than a generic consultant photo. Small footnote: "Capgemini Invent pilot, 2025. Measurements scoped to pilot workflow categories. Source package required before customer share."

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_STAT
ref: references/deck-pattern-translucent.md § LEFT-STAT + RIGHT-CONTENT sub-grid A

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "06"
  total: "16"
  background: atmos

header:
  eyebrow: "PROVEN IN PRACTICE · CAPGEMINI PILOT"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Built and validated in our own environment."
  title_font: "Satoshi 700 64px line-height:1.05 white tracking:-2px"
  layout: single_line

left_stat:
  eyebrow: "EFFICIENCY GAIN"
  eyebrow_color: cyan
  stat: "90%"
  stat_size_override: "160px"
  stat_color: lime
  sub: "efficiency for targeted workflow classes"
  sub_font: "Inter 700 28px white line-height:1.3"
  note: "Six-week pilot · Capgemini's own environment · 2025"
  note_font: "Inter 500 18px muted"
  footnote:
    text: "Source required before customer share. Measurements scoped to: reporting, cost-optimisation, budget breaches, anomaly handling."
    font: "Inter 400 13px muted"
    position: "below note, small"

right_content:
  type: stat_with_bullets
  cell_class: "rc-proof"

  secondary_stat:
    value: "~50%"
    label: "manual effort reduction"
    value_font: "Satoshi 900 64px white"
    label_font: "Inter 500 18px muted"
    position: "top of cell"

  bullets:
    - "Six-week pilot in Capgemini's own environment"
    - "Workflows built and validated by the delivery team"
    - "Waste-removal workflow tested end-to-end and confirmed"
    - "Every action logged, owned, and auditable"
  bullet_font: "Inter 400 18px body"
  bullet_prefix: "—"
  bullet_prefix_color: cyan

  footnote:
    text: "Capgemini Invent pilot, 2025. Source package required. Measurements scoped to pilot workflow categories."
    font: "Inter italic 400 12px muted"
    position: "bottom of cell"

green_moment: "LEFT-STAT '90%' (#aaff00)"

anti_pattern_checks:
  - Secondary stat '~50%' is WHITE (not lime) — lime reserved for primary stat hero
  - Bullet prefix is CYAN (supporting evidence) — NOT lime
  - Footnote is italic muted — smallest type on slide, bottom-anchored
  - Customer-shareable source package required for 90% and ~50% before final export
──────────────────────────────────────────────────────────────────── -->

---

## Slide 7 — The 6-Week Proof of Value

**Title:** The 6-Week Proof of Value
**Headline:** Structured. Fast. Focused on measurable value.

**Body:**
- Week 1: Deploy tooling and integrate stack
- Week 2: Agree priorities and success KPIs
- Weeks 3–5: Execute scoped automation workflows
- Week 6: Validate, measure, plan next phase
- Fixed scope, fixed price, clear outcomes

**Design cue:** Four-box horizontal timeline (Deploy → Plan → Execute → Validate). Use the exact four-phase labels from the Capgemini offer deck slide 10. Add a quiet handoff line: Capgemini governs the workstream; OpenOps runs the automation path.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_TIMELINE
ref: references/deck-pattern-translucent.md § RIGHT-CONTENT diagram cell

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "07"
  total: "16"
  background: atmos

header:
  eyebrow: "THE 6-WEEK PROOF OF VALUE"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Structured. Fast. Focused on measurable value."
  title_font: "Satoshi 700 64px line-height:1.05 white tracking:-2px"

left_stat:
  eyebrow: "WEEKS"
  eyebrow_color: cyan
  stat: "6"
  stat_class: xl
  stat_color: lime
  sub: "Fixed scope. Fixed price. Clear outcomes."
  sub_font: "Inter 700 28px white line-height:1.3"
  note: "First value in weeks 3–5"
  note_font: "Inter 500 18px muted"
  division_note: "Capgemini governs the workstream · OpenOps runs the automation path"
  division_note_font: "Inter 500 14px muted"

right_content:
  type: timeline_4box
  cell_class: "rc-timeline"

  phases:
    - num: "1"
      week: "WEEK 1"
      label: "Deploy"
      desc: "Deploy tooling and integrate stack"
      connector: "→"
      week_color: meta

    - num: "2"
      week: "WEEK 2"
      label: "Plan"
      desc: "Agree priorities and success KPIs"
      connector: "→"

    - num: "3"
      week: "WEEKS 3–5"
      label: "Execute"
      desc: "Execute scoped automation workflows"
      connector: "→"
      highlight: true
      highlight_bg: "rgba(170,255,0,0.06)"
      highlight_border: "rgba(170,255,0,0.20)"
      highlight_label_color: lime

    - num: "4"
      week: "WEEK 6"
      label: "Validate"
      desc: "Validate, measure, plan next phase"
      connector: null
      terminal: true
      terminal_bg: "rgba(170,255,0,0.08)"
      terminal_label_color: lime

  phase_label_font: "Satoshi 700 28px white"
  phase_desc_font: "Inter 400 16px muted"
  phase_week_font: "Inter 700 11px meta uppercase tracking:2px"
  phase_bg: "rgba(255,255,255,0.04)"
  phase_border: "rgba(255,255,255,0.10)"
  connector_color: "rgba(255,255,255,0.20)"

green_moment: "LEFT-STAT '6' (#aaff00) + Execute + Validate phases lime tint"

anti_pattern_checks:
  - Execute (wks 3-5) and Validate (wk 6) get lime tint — where value is delivered
  - Phase labels are WHITE — lime only on highlight tints
──────────────────────────────────────────────────────────────────── -->

---

## Slide 8 — Workflow 1: Cloud Waste Removal

**Title:** Workflow 1 — Cloud Waste Removal
**Headline:** Find waste, notify owners, clean automatically.

**Body:**
- Detection runs continuously across accounts
- Owners notified in their preferred channel
- Options presented; approval takes one click
- Low-risk items auto-remediated with your rules
- Savings captured and attributed in real time

**Design cue:** Comparison table plus a small bounded "savings attribution" strip below the rows. Use approved OpenOps operational marks for detection, notification, approval, action, and attribution.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_COMPARISON
ref: references/deck-pattern-translucent.md § RIGHT-CONTENT comparison cell
note: This COMPARISON template is the standard for ALL 6 workflow slides (Slides 8–13). Same CSS. Same column structure. Only content changes.

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "08"
  total: "16"
  background: atmos

header:
  eyebrow: "WORKFLOW 01 · CLOUD WASTE REMOVAL"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Find waste, notify owners, clean automatically."
  title_font: "Satoshi 700 64px line-height:1.05 white tracking:-2px"

left_stat:
  eyebrow: "WORKFLOW"
  eyebrow_color: cyan
  stat: "01"
  stat_class: xl
  stat_color: lime
  sub: "Cloud waste removal — continuous, automated."
  sub_font: "Inter 700 28px white line-height:1.3"
  note: "Low-risk items auto-remediated · savings attributed in real time"
  note_font: "Inter 500 18px muted"

right_content:
  type: comparison_table
  cell_class: "rc-comparison"
  visual_variant:
    type: "attribution_strip"
    label: "Savings captured and attributed"
    values: ["owner", "account", "workflow", "month"]
    position: "below comparison rows"
    accent: cyan
  columns:
    - key: step
      label: "Step"
      width: "180px"
      font: "Inter 600 14px white"
    - key: without
      label: "Without OpenOps"
      width: flex
      font: "Inter 400 14px muted"
      header_color: amber
    - key: with
      label: "With OpenOps"
      width: flex
      font: "Inter 400 14px body"
      header_color: lime

  rows:
    - step: "Detection"
      without: "Manual review of dashboards"
      with: "Continuous detection across accounts"
    - step: "Notification"
      without: "Email chain or spreadsheet ticket"
      with: "Owner notified in preferred channel"
    - step: "Approval"
      without: "Async back-and-forth, days of delay"
      with: "Options presented, one-click approval"
    - step: "Action"
      without: "Engineer manual change, high touch cost"
      with: "Low-risk items auto-remediated with your rules"
    - step: "Attribution"
      without: "Manual tracking spreadsheet"
      with: "Savings captured and attributed in real time"

  header_row:
    bg: "rgba(255,255,255,0.04)"
    font: "Inter 700 12px uppercase tracking:1.5px"

  row_striping: "rgba(255,255,255,0.020)"
  row_height: 60px

green_moment: "LEFT-STAT '01' (#aaff00) + 'With OpenOps' column header (lime)"

anti_pattern_checks:
  - 'Without OpenOps' header is AMBER — contrast with lime 'With OpenOps'
  - Same template repeats on Slides 9–13 — ensure CSS class rc-comparison is consistent
  - Left-stat eyebrow cycles: 01, 02, 03… for each workflow slide
──────────────────────────────────────────────────────────────────── -->

---

## Slide 9 — Workflow 2: Automated Guardrails (Tagging)

**Title:** Workflow 2 — Automated Guardrails
**Headline:** Tagging compliance without the cleanup sprint.

**Body:**
- Non-compliant resources flagged at creation
- Owner notified with required tag context
- Provisional tags applied where rules allow
- Tagging coverage rises as a side effect
- Chargeback and cost allocation become trustworthy

**Design cue:** Same comparison template, with a compact coverage sparkline in the lower-right: baseline → target. The sparkline is cyan/white with a small lime endpoint only.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_COMPARISON
ref: Slide 8 rc-comparison template — same CSS

chrome:
  page: "09"
  total: "16"
  eyebrow: "WORKFLOW 02 · AUTOMATED GUARDRAILS"
  title: "Tagging compliance without the cleanup sprint."

left_stat:
  stat: "02"
  sub: "Automated guardrails — tagging without the sprint."
  note: "Non-compliant resources flagged · provisional tags applied · coverage rises"

right_content:
  visual_variant:
    type: "coverage_sparkline"
    label: "Tagging coverage"
    trend: "baseline_to_target"
    line_color: cyan
    endpoint_color: lime
    position: "below comparison rows"

  rows:
    - step: "Detection"
      without: "Periodic tagging audit reports"
      with: "Non-compliant resources flagged at creation"
    - step: "Notification"
      without: "Batch email to team, ignored"
      with: "Owner notified with required tag context"
    - step: "Remediation"
      without: "Manual cleanup sprint, weeks later"
      with: "Provisional tags applied where rules allow"
    - step: "Coverage"
      without: "Decays between sprints"
      with: "Rises continuously as a side effect"
    - step: "Reporting"
      without: "Chargeback data unreliable"
      with: "Chargeback and cost allocation become trustworthy"

green_moment: "LEFT-STAT '02' (#aaff00)"
anti_pattern_checks:
  - Preserve the shared rc-comparison table, but add one bounded mini-visual for variation
  - Sparkline endpoint can be lime; line itself stays cyan/white
──────────────────────────────────────────────────────────────────── -->

---

## Slide 10 — Workflow 3: Anomaly Response

**Title:** Workflow 3 — Anomaly Response
**Headline:** Catch cost spikes in hours, not days.

**Body:**
- Anomaly signal ingested from your existing tools
- Root cause enriched automatically with context
- Notification routed to the correct owner
- Owner confirms, escalates, or resolves quickly
- Mean time to understand drops dramatically

**Design cue:** Same comparison template, with a before/after time bar: "72 hours → under 8 hours" (pilot result). Include source package requirement.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_COMPARISON
ref: Slide 8 rc-comparison template — same CSS

chrome:
  page: "10"
  total: "16"
  eyebrow: "WORKFLOW 03 · ANOMALY RESPONSE"
  title: "Catch cost spikes in hours, not days."

left_stat:
  stat: "03"
  sub: "Cost spikes resolved in hours, not days."
  note: "72 hours → under 8 hours (Capgemini pilot)"
  source_note: "Source required before customer share: anomaly-response pilot timing."

right_content:
  rows:
    - step: "Detection"
      without: "Report received next day or later"
      with: "Anomaly signal ingested from existing tools in real time"
    - step: "Enrichment"
      without: "Manual investigation by FinOps team"
      with: "Root cause enriched automatically with context"
    - step: "Routing"
      without: "Email to team, unclear owner"
      with: "Notification routed to the correct owner"
    - step: "Resolution"
      without: "Async back-and-forth, 72+ hours"
      with: "Owner confirms, escalates, or resolves — under 8 hours"
    - step: "Understanding"
      without: "Mean time to understand: days"
      with: "Mean time to understand: drops dramatically"

  secondary_stat:
    before: "72 hrs"
    after: "< 8 hrs"
    label: "mean time to understand (Capgemini pilot)"
    position: "below comparison table"
    before_color: amber
    after_color: lime
    source_required: true

green_moment: "LEFT-STAT '03' (#aaff00) + '< 8 hrs' after value in lime"
anti_pattern_checks:
  - Customer-shareable source package required for 72 hrs → < 8 hrs before final export
──────────────────────────────────────────────────────────────────── -->

---

## Slide 11 — Workflow 4: Scheduled Workloads

**Title:** Workflow 4 — Scheduled Workloads
**Headline:** Turn off what nobody is using.

**Body:**
- Non-production workloads off on weekends
- Team-specific exceptions handled per rule
- Owner approves shutdowns in their channel
- Savings in the first month, every month
- Low blast radius; reversible immediately

**Design cue:** Same comparison template, with a compact weekly schedule band showing nights/weekends off and exceptions as muted ticks.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_COMPARISON
ref: Slide 8 rc-comparison template — same CSS

chrome:
  page: "11"
  total: "16"
  eyebrow: "WORKFLOW 04 · SCHEDULED WORKLOADS"
  title: "Turn off what nobody is using."

left_stat:
  stat: "04"
  sub: "Scheduled workloads — savings every month."
  note: "Non-production off on weekends · reversible immediately"

right_content:
  visual_variant:
    type: "weekly_schedule_band"
    label: "Nights and weekends off"
    active_color: lime
    exception_color: cyan
    muted_color: meta
    position: "below comparison rows"

  rows:
    - step: "Schedule"
      without: "Manual cron jobs, brittle and undocumented"
      with: "Non-production workloads off on weekends via rule"
    - step: "Exceptions"
      without: "Team-specific exceptions break the rule or get ignored"
      with: "Team-specific exceptions handled per rule"
    - step: "Approval"
      without: "Owner unaware until something is missing"
      with: "Owner approves shutdowns in their channel"
    - step: "Savings"
      without: "Irregular — forgotten after initial setup"
      with: "Savings in the first month, every month"
    - step: "Risk"
      without: "High blast radius on manual changes"
      with: "Low blast radius — reversible immediately"

green_moment: "LEFT-STAT '04' (#aaff00)"
anti_pattern_checks:
  - Schedule band is data-like and restrained; do not use a decorative clock illustration as the main visual
──────────────────────────────────────────────────────────────────── -->

---

## Slide 12 — Workflow 5: Commitment Management

**Title:** Workflow 5 — Commitment Management
**Headline:** Approved commitments, not forgotten recommendations.

**Body:**
- Recommendations ingested from your existing tools
- Utilisation analysed for every proposal
- Approval chain routed through finance automatically
- Purchase executed only on human sign-off
- Post-purchase coverage monitored continuously

**Design cue:** Same comparison template, with a small approval chain showing FinOps → Engineering → Finance gates beneath the table.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_COMPARISON
ref: Slide 8 rc-comparison template — same CSS

chrome:
  page: "12"
  total: "16"
  eyebrow: "WORKFLOW 05 · COMMITMENT MANAGEMENT"
  title: "Approved commitments, not forgotten recommendations."

left_stat:
  stat: "05"
  sub: "Commitment management — finance-gated and auditable."
  note: "FinOps → Engineering → Finance approval chain"

right_content:
  visual_variant:
    type: "approval_chain"
    gates: ["FinOps", "Engineering", "Finance"]
    connector_color: "rgba(255,255,255,0.20)"
    final_gate_color: lime
    position: "below comparison rows"

  rows:
    - step: "Ingest"
      without: "Recommendations sit in FinOps tool, unreviewed"
      with: "Recommendations ingested from existing tools automatically"
    - step: "Analysis"
      without: "Manual utilisation analysis, ad-hoc"
      with: "Utilisation analysed for every proposal"
    - step: "Approval"
      without: "Informal approval via email, no audit trail"
      with: "Approval chain routed through finance automatically"
    - step: "Purchase"
      without: "FinOps makes purchase unilaterally"
      with: "Purchase executed only on human sign-off"
    - step: "Coverage"
      without: "Post-purchase coverage not monitored"
      with: "Post-purchase coverage monitored continuously"

green_moment: "LEFT-STAT '05' (#aaff00)"
anti_pattern_checks:
  - Approval chain supports the finance-gated message; table remains the primary structure
──────────────────────────────────────────────────────────────────── -->

---

## Slide 13 — Workflow 6: Software License Optimisation

**Title:** Workflow 6 — Software License Optimisation
**Headline:** Data-driven licensing decisions, continuously updated.

**Body:**
- BYOL and cloud licensing continuously monitored
- Over-provisioned editions flagged for review
- Alternatives identified with usage evidence
- Procurement negotiates with live data
- Remediation routed through approval workflow

**Design cue:** Same comparison template, with a four-tile license evidence grid for SQL, Oracle, Windows, and RHEL. Tiles are text/data chips, not vendor-color logo treatments.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_COMPARISON
ref: Slide 8 rc-comparison template — same CSS

chrome:
  page: "13"
  total: "16"
  eyebrow: "WORKFLOW 06 · LICENSE OPTIMISATION"
  title: "Data-driven licensing decisions, continuously updated."

left_stat:
  stat: "06"
  sub: "License optimisation — continuous, evidence-based."
  note: "SQL, Oracle, Windows, RHEL · BYOL and cloud licensing"

right_content:
  visual_variant:
    type: "license_evidence_grid"
    tiles: ["SQL", "Oracle", "Windows", "RHEL"]
    tile_bg: "rgba(255,255,255,0.04)"
    tile_border: "rgba(255,255,255,0.10)"
    active_tile_border: "rgba(170,255,0,0.20)"
    position: "below comparison rows"

  rows:
    - step: "Monitoring"
      without: "Annual licensing review, stale data"
      with: "BYOL and cloud licensing continuously monitored"
    - step: "Detection"
      without: "Over-provisioned editions discovered at renewal"
      with: "Over-provisioned editions flagged for review continuously"
    - step: "Analysis"
      without: "Procurement negotiates with last year's data"
      with: "Alternatives identified with current usage evidence"
    - step: "Negotiation"
      without: "Finance negotiates blind"
      with: "Procurement negotiates with live data"
    - step: "Remediation"
      without: "Manual change, no approval trail"
      with: "Remediation routed through approval workflow"

green_moment: "LEFT-STAT '06' (#aaff00)"
anti_pattern_checks:
  - Do not use vendor brand colors for SQL, Oracle, Windows, or RHEL
  - Evidence grid is bounded below the table to avoid six identical workflow slides
──────────────────────────────────────────────────────────────────── -->

---

## Slide 14 — What You Get In 6 Weeks

**Title:** What You Get In 6 Weeks
**Headline:** Deliverables. KPIs. Evidence. A plan.

**Body:**
- One or two workflows live in production
- Measured baseline and post-workflow outcomes
- Written case with ROI math for leadership
- Audit trail of every change executed
- Strategic roadmap for scaling FinOps automation

**Design cue:** Five-column checklist layout. Each column has an approved OpenOps operational mark and a one-word label (Workflows, Measurement, Case, Audit, Roadmap). Keep marks muted; lime belongs to the column numbers.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_CHECKLIST
ref: references/deck-pattern-translucent.md § RIGHT-CONTENT full-width cell

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "14"
  total: "16"
  background: atmos

header:
  eyebrow: "WHAT YOU GET IN 6 WEEKS"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Deliverables. KPIs. Evidence. A plan."
  title_font: "Satoshi 700 72px line-height:1.05 white tracking:-2px"

panel:
  type: five_column_checklist
  cell_class: "rc-checklist"

  columns:
    - num: "01"
      label: "Workflows"
      desc: "One or two automation workflows live in production"
      icon: "workflow-icon"
      num_color: lime

    - num: "02"
      label: "Measurement"
      desc: "Measured baseline and post-workflow outcomes"
      icon: "chart-icon"
      num_color: lime

    - num: "03"
      label: "Case"
      desc: "Written ROI case with math for leadership"
      icon: "document-icon"
      num_color: lime

    - num: "04"
      label: "Audit"
      desc: "Complete audit trail of every change executed"
      icon: "log-icon"
      num_color: lime

    - num: "05"
      label: "Roadmap"
      desc: "Strategic roadmap for scaling FinOps automation"
      icon: "roadmap-icon"
      num_color: lime

  num_font: "Satoshi 900 48px lime"
  label_font: "Satoshi 700 22px white"
  desc_font: "Inter 400 16px muted"
  col_bg: "rgba(255,255,255,0.04)"
  col_border: "rgba(255,255,255,0.10)"
  col_padding: "32px 24px"

green_moment: "Five column numbers in lime — each is bounded within its cell"

anti_pattern_checks:
  - Five lime numbers across the panel — each is self-contained in its cell column (bounded zones rule)
  - Labels are WHITE — NOT lime
  - Icon areas are meta/muted — NOT lime
──────────────────────────────────────────────────────────────────── -->

---

## Slide 15 — Investment & Engagement

**Title:** Investment & Engagement
**Headline:** Fixed scope. Clear outcomes. Short commitment.

**Body:**
- Six-week Proof of Value engagement
- Capgemini-led delivery and FinOps expertise
- Platform deployed and configured for you
- Scoped workflows agreed before week one
- KPIs defined up front, measured at week six
- No long-term commitment during the POV

**Design cue:** Four-box visual of the commitment shape — "Scope locked → KPIs agreed → Workflows live → Results reported." Commercial detail intentionally omitted; the consultant shares engagement-letter terms in follow-up, not on the slide.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_CONTENT
ref: references/deck-pattern-translucent.md § RIGHT-CONTENT sub-grid C

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "15"
  total: "16"
  background: atmos

header:
  eyebrow: "INVESTMENT & ENGAGEMENT"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "Fixed scope. Clear outcomes. Short commitment."
  title_font: "Satoshi 700 64px line-height:1.05 white tracking:-2px"

left_stat:
  eyebrow: "POV DURATION"
  eyebrow_color: cyan
  stat: "6"
  stat_class: xl
  stat_color: lime
  sub: "weeks. Fixed scope, fixed outcomes."
  sub_font: "Inter 700 28px white"
  note: "No long-term commitment during the PoV"
  note_font: "Inter 500 18px muted"

right_content:
  type: commitment_shape
  cell_class: "rc-commitment"

  steps:
    - label: "Scope locked"
      desc: "Workflows and success KPIs agreed before week one"
      connector: "→"
    - label: "KPIs agreed"
      desc: "Measurement criteria defined and shared"
      connector: "→"
    - label: "Workflows live"
      desc: "Automation in production by week three"
      connector: "→"
      highlight: true
      highlight_color: lime
    - label: "Results reported"
      desc: "Measured outcomes at week six, ready for decision"
      connector: null
      terminal: true
      terminal_color: lime

  commercial_note:
    text: "Commercial detail shared in the engagement letter — not on this slide."
    font: "Inter italic 400 13px muted"
    position: "below steps"

  bullets:
    - "Capgemini-led delivery and FinOps expertise"
    - "Platform deployed and configured for you"
  bullet_font: "Inter 400 17px body"
  bullet_prefix: "—"

green_moment: "LEFT-STAT '6' (#aaff00) + 'Workflows live' and 'Results reported' lime highlight"
──────────────────────────────────────────────────────────────────── -->

---

## Slide 16 — Next Steps

**Title:** Next Steps
**Headline:** A call. A scope. A start.

**Body:**
- 30-minute working session to scope the POV
- Confirm stack, accounts, and priority workflow
- Sign the engagement and schedule the kickoff
- First value in the first two weeks
- Let's put a date on the calendar

**Design cue:** Three large numbered action cells in a row: "Scope", "Sign", "Start". Use numbers and subtle operational marks instead of generic large illustrations. A date placeholder sits below.

<!-- DESIGN SPEC ─────────────────────────────────────────────────────
pattern: PANEL_NEXT_STEPS
ref: references/deck-pattern-translucent.md § RIGHT-CONTENT sub-grid

chrome:
  version_meta: "V.1 · 2026"
  partner_logo_rail: "[PENDING]"
  page: "16"
  total: "16"
  background: atmos

header:
  eyebrow: "NEXT STEPS"
  eyebrow_font: "Inter 700 16px cyan uppercase tracking:3px"
  title: "A call. A scope. A start."
  title_font: "Satoshi 700 80px line-height:1.05 white tracking:-3px"

panel:
  type: three_step_cta
  cell_class: "rc-cta"

  steps:
    - num: "01"
      label: "Scope"
      desc: "30-minute working session — confirm stack, accounts, and priority workflow"
      num_color: lime

    - num: "02"
      label: "Sign"
      desc: "Sign the engagement and schedule the kickoff"
      num_color: lime

    - num: "03"
      label: "Start"
      desc: "First value in the first two weeks"
      num_color: lime
      highlight: true
      highlight_bg: "rgba(170,255,0,0.06)"
      highlight_border: "rgba(170,255,0,0.20)"

  date_placeholder:
    text: "[DATE TBD — let's put a date on the calendar]"
    font: "Inter 700 20px cyan uppercase tracking:2px"
    position: "below steps, centered"
    border: "1px rgba(88,200,178,0.30) border-radius:4px padding:12px 24px"

  footer_contacts:
    openops: "founders@openops.com"
    capgemini: "[Capgemini Account contact]"
    font: "Inter 400 14px muted"
    position: "bottom of slide, left-aligned"

green_moment: "Step nums 01, 02, 03 in lime + 'Start' step lime tint"

anti_pattern_checks:
  - Three lime step numbers — each bounded in its own column cell
  - Date placeholder is CYAN (action-oriented, not lime) — lime reserved for step numbers
  - Footer contacts in muted — quiet, not competing with CTA
──────────────────────────────────────────────────────────────────── -->
