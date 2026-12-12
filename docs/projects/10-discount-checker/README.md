# 10. Discount Eligibility Checker

Level: Intermediate. Time: 2h. API v67. Branch: `project/10-discount-checker`.
Prereq: Level 1.

Business scenario I1: a sales rep checks discount eligibility before quoting.
Persona: sales rep.

## What you build

`discountChecker` on imperative `DiscountService.checkEligibility`
(`with sharing`, user mode): three pricing rules evaluate server-side and
return a breakdown; the component renders eligible/blocked state, fires an
`eligibilitychecked` custom event for parents, shows toasts, and offers an
error-panel retry.

## Concepts

| Concept                     | Where you meet it                             |
| --------------------------- | --------------------------------------------- |
| Imperative Apex             | Rule evaluation on demand, not on load        |
| `{ data, errors }` handling | Reading the full Aura response shape          |
| Custom events               | `eligibilitychecked` payload for parent flows |
| Error panel + retry         | Recoverable failure UX                        |

## Setup

Deploy the bundle plus `DiscountService.cls`; place on an Opportunity record
page with the recordId wired.

## Tasks

- [ ] Render the rule breakdown for an eligible opportunity.
- [ ] Block with a reason when a rule fails.
- [ ] Fire `eligibilitychecked` with the result detail.
- [ ] Retry cleanly after an Apex error.

## Acceptance

- Eligible/blocked/error all render distinctly; event fires; retry works.
- Apex tests cover all rules (5 tests); Jest covers eligible, blocked, error.

## Stretch goals

- Cache the last check per record to avoid repeat calls.
- Add a manager-override request button (feeds project 11).

## Demo

Record eligible vs blocked checks as
`images/demo/level-2-discount-checker.gif` (placeholder until then).
