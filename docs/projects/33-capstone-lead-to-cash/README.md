# 33. Capstone A: Lead-to-Cash (Sales)

Level: Capstone. Time: 6h. API v67. Branch: `project/33-capstone-lead-to-cash`.
Covers batch themes: **approval + Flow embedding** + **full end-to-end demo app** (sales leg).

Composes projects 2, 3, 10, 11, 13, 19, 20. No new objects.
Demo: web lead -> opp -> guided quote -> approval -> PDF in under 10 minutes.

## Architecture

- `leadToCash` orchestrator: embeds worklist + editor + wizard via `stateStore`, nav-to-flow approval (`standard__flow` + `flow__` state), PDF status screen.
- Writes via `executeMutation` + `refreshGraphQL`; approval via Flow + `ApprovalService`.
- E2E coverage reuses the project 26 page objects (`quoteWizard`, `approvalInbox`) for the quote-to-approval path.

```mermaid
sequenceDiagram
participant S as SDR/AE
participant W as leadToCash (stateStore)
participant G as executeMutation / refreshGraphQL
participant F as Approval Flow
participant P as QuotePdfService
S->>W: Convert lead -> opp -> quote lines
W->>G: writes + refresh
W->>F: nav-to-flow (opp context)
F-->>W: approved
W->>P: generate + email PDF
P-->>S: branded PDF attached
```

## Tasks

- [ ] Convert a web lead to an opportunity (projects 2, 3).
- [ ] Check discount eligibility and configure the quote (projects 10, 19).
- [ ] Approve through the nav-to-flow handoff (projects 11, 17).
- [ ] Generate and email the branded PDF (project 20).

## Acceptance

- One demo script runs lead-to-PDF in under 10 minutes on a scratch org.
- Full Jest plus UTAM green; `CapstoneSalesService` Apex tested.

## Stretch goals

- Package the sales leg as an unlocked package.
- Add a second approval tier for large discounts.

## Demo

Record the full lead-to-cash run as `images/demo/level-4-capstone-lead-to-cash.gif`
(placeholder until then).
