# 3. Lead Convert Form

Level: Beginner. Time: 2h. API v67. Branch: `project/03-lead-convert-form`.
Prereq: project 2.

Business scenario B1: one-click lead conversion with an account/contact
preview and navigation to the new Account.
Persona: SDR.

## What you build

`leadConvertForm` on `LeadConvertService` (user mode, `with sharing`,
`Database.convertLead`): a record edit form for the final field check, an
imperative convert call, `NavigationMixin` redirect to the converted Account,
and `c-error-panel` for failures.

## Concepts

| Concept                      | Where you meet it                                 |
| ---------------------------- | ------------------------------------------------- |
| `lightning-record-edit-form` | Previewing fields before conversion               |
| Imperative Apex              | Calling `convertLead` on button click             |
| `Database.convertLead`       | The platform conversion API with dup handling     |
| NavigationMixin `Navigate`   | Landing on the new Account record                 |
| Error panel                  | Friendly failure UX instead of a toast-only error |

## Setup

Deploy the bundle plus `LeadConvertService.cls`; place on a Lead record page.

## Tasks

- [ ] Preview the target account/contact names before converting.
- [ ] Convert on click, toast success, navigate to the Account.
- [ ] Block double-submit while the call is in flight.
- [ ] Show already-converted leads as a friendly error, not a crash.

## Acceptance

- Convert creates Account/Contact, navigates, and toasts.
- Apex tests cover success plus the already-converted path.
- Jest covers success, error, and navigation.

## Stretch goals

- Add an option to create/not-create the follow-up Task.
- Convert from the project 2 worklist row action.

## Demo

Record convert-to-Account as `images/demo/level-1-lead-convert-form.gif`
(placeholder until then).
