# 2. Lead Worklist Table

Level: Beginner. Time: 2h. API v67. Branch: `project/02-lead-worklist-table`.
Prereq: project 1.

Business scenario B1: an SDR triages new web leads in a sortable table with
row actions instead of list views.
Persona: SDR / inside sales rep.

## What you build

`leadWorklistTable` wired to cacheable Apex `LeadController.getNewLeads`
(user mode, `with sharing`): a `lightning-datatable` with row actions, toast
feedback, `refreshApex` after writes, and an empty-state wrapper when the
queue is clear.

## Concepts

| Concept               | Where you meet it                        |
| --------------------- | ---------------------------------------- |
| `@wire` Apex          | Seeding the table from `getNewLeads`     |
| Datatable row actions | Convert / new-Task actions per row       |
| `refreshApex`         | Re-querying after a row action writes    |
| `ShowToastEvent`      | Confirming the Task creation             |
| `c-empty-state-wrap`  | "Queue clear" state with zero custom CSS |

## Setup

Deploy the bundle plus `LeadController.cls`; grant Lead/Task access; add the
component to Home or an App page.

## Tasks

- [ ] List new Leads with sortable columns.
- [ ] Add a New Task row action that creates the Task, toasts, and refreshes.
- [ ] Show the empty state when the queue has zero rows.
- [ ] Surface wire errors through `c-error-panel`.

## Acceptance

- Row action creates a Task, fires a toast, and the table refreshes.
- Empty queue shows the empty state, never a blank card.
- Jest mocks the wire for rows, empty, and error.

## Stretch goals

- Add a search box that filters client-side.
- Add a Convert row action that calls project 3's service.

## Demo

Record triage plus the empty state as
`images/demo/level-1-lead-worklist-table.gif` (placeholder until then).
