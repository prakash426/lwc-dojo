# 26. UTAM E2E Track: Quote-to-Cash Journey

Level: Advanced. Time: 3h. API v67. Branch: `project/26-utam-e2e-track`.
Prereq: projects 11 (inbox), 19 (wizard).

Business scenario A1 end to end: automated UI coverage for the guided quote
flow.
Persona: QA / release engineer.

## What you build

The E2E lane in `utam/`: JSON page objects
(`quoteWizard.utam.json`, `approvalInbox.utam.json`) decoupling the test
from shadow-DOM churn, a `quoteToCash.test.js` journey (wizard walk ->
priced total -> send for approval -> inbox approve with comment -> inbox
zero), and `wdio.conf.js` (headless Chrome, env-driven target org). Every
locator keys off a `data-action` / `data-testid` hook in projects 11 and
19, never bare CSS structure or XPath. The journey reports pending
(skipped), never red, when no target org is configured.

## Concepts

| Concept                      | Where you meet it                             |
| ---------------------------- | --------------------------------------------- |
| UTAM page objects            | JSON locators surviving DOM churn             |
| `data-*` / `aria-*` locators | Stable hooks over CSS/XPath                   |
| Journey tests                | 10-20 high-value paths, not exhaustive clicks |
| Shadow piercing              | WebdriverIO `>>>` across open shadow roots    |

## Setup

This lane is opt-in (see `docs/testing.md`): install the WebdriverIO
packages, deploy projects 11 and 19 to a scratch org, expose both on
navigation-friendly pages, then run
`TARGET_ORG_URL=https://<org> npm run test:ui`.

## Tasks

- [ ] Add `data-*` hooks to any newly automated component first.
- [ ] Extend the page objects before touching the journey.
- [ ] Run the journey headless against a scratch org.
- [ ] Keep the journey count under 20.

## Acceptance

- `npm run test:ui` passes quote-to-approval headless with a target org.
- Without `TARGET_ORG_URL`, the spec skips with a clear message.

## Stretch goals

- Add the finder-to-field-fix journey (project 34 path).
- Run the lane in CI against a scratch org.

## Demo

Record the headless run as `images/demo/level-3-utam-e2e-track.gif`
(placeholder until then).
