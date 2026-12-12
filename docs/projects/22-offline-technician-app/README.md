# 22. Offline Technician App

Level: Advanced. Time: 5h. API v67. Branch: `project/22-offline-technician-app`.
Prereq: projects 8 (explicit-field reads), 21 (field domain). Read
`docs/offline.md` first.

Business scenario A2: a tech completes work orders offline with photos and
notes, then syncs.
Persona: mobile field technician.

## What you build

`offlineTechApp`: the offline-first track. Statically analyzable LWC,
explicit-field `getRecord` on `WorkOrder.Description` (never by-layout),
localStorage draft queue with a conflict-resolution UX, camera/file input
for site photos, and online/offline event handling. No Apex on the offline
path: writes queue as drafts and sync on reconnect.

## Concepts

| Concept                     | Where you meet it                                                 |
| --------------------------- | ----------------------------------------------------------------- |
| Explicit-field `getRecord`  | The only offline-safe record read                                 |
| `lightning/uiGraphQLApi` v1 | Offline reads (never v2 `lightning/graphql`)                      |
| Draft queue + conflict UX   | Server-vs-draft resolution on reconnect                           |
| Static analyzability        | No dynamic imports of uncached modules                            |
| Briefcase Builder           | Primed record sets (50K/object, 5 briefcases, 10 rules, 3 levels) |

## Setup

Deploy the bundle. Configure a Briefcase for WorkOrder in Setup; test with
the Mobile Publisher preview or Salesforce Mobile App Plus in airplane mode.

## Tasks

- [ ] Load the work order with explicit fields only.
- [ ] Queue note drafts plus a photo while offline.
- [ ] Reconnect and sync with visible conflict resolution.
- [ ] Show the offline badge whenever `navigator.onLine` is false.

## Acceptance

- Works airplane-mode end to end; syncs and resolves on reconnect.
- Jest covers queue plus conflict branches with the network stubbed off.

## Stretch goals

- Move drafts from localStorage to SmartStore.
- Add signature capture alongside photos.

## Demo

Record offline-to-sync as `images/demo/level-3-offline-technician-app.gif`
(placeholder until then).
