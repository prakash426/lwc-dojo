# 19. CPQ Lite: Guided Selling Wizard

Level: Advanced. Time: 5h. API v67. Branch: `project/19-cpq-lite-wizard`.
Prereq: projects 6 (wizards), 10 (pricing rules), 14 (shared state).

Business scenario A1: an AE configures product bundles with pricing rules
and approval handoffs.
Persona: AE / quoting specialist (manufacturing).

## What you build

`cpqLiteWizard` (parent orchestrator: 4-step path, tree-grid bundle picker,
dynamic price-book/currency picklists via `getPicklistValues`) plus
`cpqLineEditor` (child line-item editor composed through slots, emitting
`lineschange`). Pricing runs through `PricingEngine` (user mode); unapproved
discounts block the approve step. UTAM page objects for this wizard live in
project 26, and the `data-action` / `data-testid` hooks in the template
exist for that journey.

## Concepts

| Concept                | Where you meet it                            |
| ---------------------- | -------------------------------------------- |
| Orchestrator + editors | Parent owns state, children emit changes     |
| Slots                  | Line editor header/content composition       |
| `lightning-tree-grid`  | Bundle-to-product hierarchy                  |
| Dynamic picklists      | `getObjectInfo` + `getPicklistValues` wiring |
| Pricing rules in Apex  | Testable rule matrix, blocking message       |

## Setup

Deploy both bundles plus `PricingEngine.cls`; place the wizard on an App
page. Enable Quotes in the org for the live `Pricebook2Id` picklist.

## Tasks

- [ ] Walk bundle -> configure -> price -> approve with Next/Back.
- [ ] Price a 3-tier bundle correctly through `PricingEngine`.
- [ ] Block approval when the discount exceeds the rule threshold.
- [ ] Send for approval with a success toast.

## Acceptance

- Wizard prices correctly; unapproved discounts block with a message.
- Jest covers step flow plus pricing branches; Apex covers the rule matrix.

## Stretch goals

- Add multi-currency totals with dated exchange rates.
- Persist wizard drafts per user.

## Demo

Record bundle-to-approval as `images/demo/level-3-cpq-lite-wizard.gif`
(placeholder until then).
