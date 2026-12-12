# 34. Capstone B: Case-to-Resolution (Service)

Level: Capstone. Time: 6h. API v67. Branch: `project/34-capstone-case-to-resolution`.
Covers batch themes: **full end-to-end demo app** (service leg) + **Experience Cloud portal widgets** (self-help finder embed).

Composes projects 4, 5, 15, 21, 22. No new objects.
Demo: question -> case -> console -> field fix incl. offline leg.

## Architecture

- `caseToResolution`: LMS thread (`caseThread__c` channel) from finder -> case creator -> console -> field app; empApi live status; notification center wiring.
- Offline field leg reuses project 22 pattern (queued drafts + sync).

```mermaid
sequenceDiagram
participant C as Customer (portal finder)
participant K as knowledgeFinder
participant A as Agent console (LMS)
participant F as offlineTechApp
participant N as Notification Center
C->>K: Ask question
K->>A: LMS caseThread {term, caseId}
A->>F: Dispatch work order (LMS)
F->>F: Offline fix + queue drafts
F->>A: Sync on reconnect (empApi)
A->>N: Notify customer resolved
```

## Tasks

- [ ] Ask in the finder and create the Case from the term (projects 4, 5).
- [ ] Work the Case in the console with macros (project 15).
- [ ] Dispatch to the field planner and fix offline (projects 21, 22).
- [ ] Notify the customer on resolution (project 18).

## Acceptance

- One demo runs question-to-resolution including the offline leg.
- Full Jest green; `CapstoneServiceService` Apex tested.

## Stretch goals

- Add a UTAM finder-to-resolution journey (project 26 pattern).
- Add CSAT capture on case close.

## Demo

Record the full service run as
`images/demo/level-4-capstone-case-to-resolution.gif` (placeholder until then).
