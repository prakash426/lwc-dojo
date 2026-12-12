# 6. Project Intake Wizard

Level: Beginner. Time: 2h. API v67. Branch: `project/06-project-intake-wizard`.
Prereq: project 3.

Business scenario B3: replace email-plus-spreadsheet intake with a guided
wizard that creates `Project__c` records.
Persona: operations coordinator.

## What you build

`projectIntakeWizard` (no Apex): a 3-step wizard with a progress indicator,
per-step validation, conditional step rendering, `createRecord` on finish,
post-create file upload, and navigation to the new record.

## Concepts

| Concept                        | Where you meet it                      |
| ------------------------------ | -------------------------------------- |
| `lightning-progress-indicator` | Visible step position                  |
| Conditional rendering          | One template, three steps              |
| Per-step `reportValidity`      | Blocking Next until the step is valid  |
| `createRecord` + file upload   | Record first, attachments after        |
| Complex-expression getters     | Step visibility without template logic |

## Setup

Deploy the bundle plus the `Project__c` object metadata; add to Home or an
App page.

## Tasks

- [ ] Build three steps: details, budget/schedule, review.
- [ ] Block Next on invalid input with inline messages.
- [ ] Support Back without losing entered values.
- [ ] Create the record, attach files, navigate to it.

## Acceptance

- Cannot advance with an invalid step; record creates; files attach.
- Jest walks all steps including back-navigation.

## Stretch goals

- Add a draft/resume pattern with localStorage.
- Add a review-step edit jump-back per section.

## Demo

Record the 3-step flow as `images/demo/level-1-project-intake-wizard.gif`
(placeholder until then).
