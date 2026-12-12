# 20. Quote PDF + Branded Delivery

Level: Advanced. Time: 4h. API v67. Branch: `project/20-quote-pdf-delivery`.
Prereq: project 19.

Business scenario A1: one-click branded quote PDF emailed to the customer.
Persona: AE.

## What you build

`quotePdfDelivery` (record-view-form header, `blob:` preview download,
nav-to-flow status screen, `lightning-empty-state` while generating) on
`QuotePdfService`: a schedulable plus invocable service that renders the
quote PDF, attaches it as a ContentDocument, and emails it. Nightly drafts
sweep via the schedulable path.

## Concepts

| Concept                      | Where you meet it                         |
| ---------------------------- | ----------------------------------------- |
| Schedulable + invocable Apex | One service, scheduled and Flow-triggered |
| ContentDocument attach       | PDF stored on the Quote                   |
| SingleEmailMessage           | Branded customer delivery                 |
| `blob:` preview              | LWS-clean download (project 9 pattern)    |
| Nav-to-flow status           | Watching generation progress              |

## Setup

Deploy the bundle plus `QuotePdfService.cls`; enable Quotes; schedule the
nightly job from Setup or anonymous Apex after deploy.

## Tasks

- [ ] Generate the PDF from the record button.
- [ ] Preview it via `blob:` download before sending.
- [ ] Email it to the customer contact.
- [ ] Verify the nightly schedulable covers stray drafts.

## Acceptance

- PDF generates, attaches, and emails; preview downloads LWS-clean.
- Apex tests cover scheduling plus the email path; Jest covers the UI states.

## Stretch goals

- Add a branded Visualforce-free HTML template switcher.
- Add delivery tracking (sent/opened) on the Quote.

## Demo

Record generate-to-email as `images/demo/level-3-quote-pdf-delivery.gif`
(placeholder until then).
