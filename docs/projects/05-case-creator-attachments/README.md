# 5. Case Creator with Attachments

Level: Beginner. Time: 2h. API v67. Branch: `project/05-case-creator-attachments`.
Prereq: project 4.

Business scenario B2 escalation path: create a Case prefilled from the finder
search term, with file upload.
Persona: customer escalating from self-help.

## What you build

`caseCreator` subscribed to the `SearchTerm__c` channel: the published term
prefills the Case subject, `createRecord` saves it,
`lightning-file-upload` attaches screenshots, a record-form confirm view
shows the result, and nav-to-record lands on the new Case.

## Concepts

| Concept                   | Where you meet it                                   |
| ------------------------- | --------------------------------------------------- |
| LMS subscribe/unsubscribe | Prefill plus clean connected/disconnected lifecycle |
| `createRecord` (LDS)      | Saving the Case with zero Apex                      |
| `lightning-file-upload`   | Attaching files to the new record                   |
| `lightning-record-form`   | Read-only confirm view after save                   |
| Nav-to-record             | Landing on the created Case                         |

## Setup

Deploy the bundle and the `SearchTerm__c` channel; place next to project 4 on
an App or Experience page so the LMS term flows across.

## Tasks

- [ ] Prefill the subject from the LMS term on arrival.
- [ ] Create the Case and show the confirm view.
- [ ] Attach at least one file to the created Case.
- [ ] Unsubscribe cleanly when the component disconnects.

## Acceptance

- Term arrives prefilled; Case saves with attachments; confirm view renders.
- Jest mocks LMS plus LDS `createRecord`.

## Stretch goals

- Carry the article ID alongside the term for agent context.
- Add client-side validation with inline messages.

## Demo

Record finder-term to created Case as
`images/demo/level-1-case-creator-attachments.gif` (placeholder until then).
