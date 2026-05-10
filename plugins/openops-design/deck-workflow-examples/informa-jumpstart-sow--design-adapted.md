---
name: OpenOps Jumpstart Professional Services - Scope of Work for Informa
version: 1.0
date: 2026-04-15
owner: Sales / Solutions
confidentiality: Customer-Shareable
audience: Informa Technology Procurement + Cloud & Infrastructure leadership
intended_use: Customer-shareable Jumpstart Professional Services SOW summary for Informa.
doc_class: datasheet
format: 6-slide HTML/PPTX deck
customer: Informa
deal_id: 435851761850
design_system: openops-v5.0.0
render_family: pattern-slide-panel
adapted_source: /Users/davidbudzik/Downloads/informa-jumpstart-sow-spec.md
---

<!--
OpenOps design adaptation notes:
- Treatment: PATTERN-SLIDE-PANEL, the default commercial/customer deck treatment.
- Partner logo: none. Informa appears in copy and rail text only unless an approved Informa mark is supplied.
- Brand rules: Satoshi headings, Inter body, dark baseline, #aaff00 as one controlled signal.
-->

---

## Slide 1 - Cover

**Title:** OpenOps Jumpstart Professional Services - Scope of Work for Informa
**Headline:** Jumpstart scope for Informa
**Subtitle:** 40-hour professional services bank scoped to the Informa pilot.

**Body:**
- Companion to the Pricing Options Memo
- Customer-shareable
- v1.0 - 2026-04-15

<!-- DESIGN SPEC
pattern: "COVER"
eyebrow: "OPENOPS JUMPSTART - INFORMA"
-->

---

## Slide 2 - What This Document Covers

**Title:** What this document covers.
**Headline:** 40 hours. Seven workstreams. Clear prerequisites.

**Body:**
This document translates the Jumpstart Professional Services bank into the specific Informa pilot scope.

**Numbered list:**
1. **Allocation.** Hour-by-hour use of the 40-hour bank across the Informa pilot workstreams.
2. **Accountability.** What OpenOps delivers and what Informa provides before each dependency can move.
3. **Boundaries.** What is outside the 40 hours and how add-on work is scoped.

**Highlight:** The scope is finite, explicit, and tied to the three pilot success criteria.

<!-- DESIGN SPEC
pattern: "PANEL_CHECKLIST"
-->

---

## Slide 3 - The 40-Hour Bank

**Title:** The 40-hour bank, by workstream.
**Headline:** Seven workstreams convert 40 hours into a working pilot.
**Subtitle:** Platform setup, four integrations, Power BI handoff, and custom workflows for the three success criteria.

**Cards:**

### Platform and integrations - 32 hours

- **4h** managed OpenOps instance, pilot users, Entra SSO, admin handover.
- **6h** IBM Cloudability API validation, recommendation ingest, duplicate handling, account mapping.
- **8h** AWS pilot account onboarding, IAM role, Compute Optimizer, read access, scoped automation-write permissions.
- **14h** ServiceNow ticket sync, Teams notifications, and Power BI PostgreSQL endpoint with dashboard skeletons.

### Custom workflow build - 8 hours

- Three pilot workflows: ingest + dedup, owner notification + approval, low/medium-risk automation.
- False-positive handling and handoff logic built against the three pilot success criteria.
- Engagement led by Solutions Architecture, FinOps Engineering, and VP Product.
- Informa decides final allocation inside each workstream as scoping proceeds.

**Highlight:** 40 hours across 7 workstreams, led by Solutions Architecture, FinOps Engineering, and VP Product.

<!-- DESIGN SPEC
pattern: "PANEL_TWO_COL"
-->

---

## Slide 4 - OpenOps vs Informa

**Title:** What OpenOps delivers vs. what Informa provides.
**Headline:** Every deliverable has a matching prerequisite.
**Subtitle:** The scoping workshop locks owners, access, and workflow definitions before implementation starts.

**Cards:**

### OpenOps delivers

- Dedicated OpenOps instance, pilot users, Entra SSO configuration, and admin handover.
- Cloudability recommendation ingest, AWS pilot onboarding, ServiceNow sync, Teams notifications, and Power BI endpoint setup.
- Three pilot workflows: ingest + dedup, owner notification + approval, low/medium-risk automation, and false-positive handling.
- Live walkthrough, recorded handover, and runbook for the OpenOps account contact.

### Informa provides

- 2-3 named pilot users, Entra tenant ID, admin consent, and the representative AWS pilot account.
- Cloudability API key, AWS role creation rights, Compute Optimizer enabled, and ServiceNow service-account access.
- Microsoft OAuth consent, Teams recipients, Power BI access, BI contact, and network egress to the OpenOps endpoint.
- Sign-off on workflow definitions and the low/medium-risk automations enabled for the pilot.

**Highlight:** Access and ownership are the critical path.

<!-- DESIGN SPEC
pattern: "PANEL_TWO_COL"
-->

---

## Slide 5 - Support During The Pilot

**Title:** Support during the pilot.
**Headline:** Jumpstart includes direct access during the active engagement.
**Subtitle:** OpenOps stays close while the pilot is being configured and validated.

**Cards:**

### Included with Jumpstart

- Direct access to the assigned Solutions Architect and VP Product through a shared Teams channel.
- Daily business-hours availability in the UK timezone while the engagement is active.
- Same-business-day escalation to OpenOps Engineering for bugs found during pilot setup.
- Scoping workshop facilitation in person or via Teams.

### After Jumpstart - Enterprise Support

- 24x7 email and chat support; 24x7 phone support for severity-1 issues.
- 2 business-hours response for severity 1 and 4 business-hours response for severity 2.
- 99.9% uptime SLA on the managed instance.
- Dedicated account manager named after the agreement is signed.

**Highlight:** The standout inclusion is direct access to the Solutions Architect and VP Product.

<!-- DESIGN SPEC
pattern: "PANEL_TWO_COL"
-->

---

## Slide 6 - Outside The 40-Hour Bank

**Title:** What's not in the 40-hour bank - and how to add it.
**Headline:** The Jumpstart bank covers the pilot, not the full production rollout.

**Body:**
The 40-hour bank is scoped to the pilot's single representative AWS account and the seven workstreams above.

**Numbered list:**
1. **Full-estate onboarding.** Year-1 and Year-2 expansion to more AWS accounts, Azure subscriptions, GCP projects, or Alibaba Cloud is scoped through the Mutual Action Plan.
2. **Custom workflows beyond pilot criteria.** Forecasting alerts, RI/SP rebalancing, custom reporting, or other FinOps workflows use separate services hour banks.
3. **Additional production integration work.** Standard production deployment is part of OpenOps; proprietary internal-tool integrations are scoped separately.

**Highlight:** Pre-scoping workshop output: a signed Pilot Charter with named owners and dates, attached to the Mutual Action Plan.

<!-- DESIGN SPEC
pattern: "PANEL_CHECKLIST"
-->
