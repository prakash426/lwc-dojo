# 11. Approval Inbox

Level: Intermediate. Time: 3h. API v67. Branch: `project/11-approval-inbox`.
Prereq: project 10.

Business scenario I1: a sales manager triages discount requests with an audit
trail.
Persona: sales manager + finance approver.

## What you build

`approvalInbox` plus `approvalActionModal` on `ApprovalService` and the
`Approval_Request__c` object: a datatable inbox with inline comment editing,
row-action approve/reject modal with comments, `refreshApex` after every
write, and an `empApi` platform-event subscription
(`Approval_Request_Event__e`) for live arrivals.

## Concepts

| Concept                    | Where you meet it                            |
| -------------------------- | -------------------------------------------- |
| Datatable inline edit      | Comment edits saved via `onsave`             |
| Custom modal events        | `close` / `decided` contract with the parent |
| `refreshApex`              | Re-query after approve/reject/save           |
| Platform events + `empApi` | Live inbox refresh on new requests           |

## Setup

Deploy both bundles, `ApprovalService.cls`, the `Approval_Request__c` object
(4 fields), and the platform event; add the inbox to Home or an App page.

## Tasks

- [ ] List pending requests with inline comment editing.
- [ ] Approve/reject from the modal with mandatory comments on reject.
- [ ] Refresh the list after every write without a page reload.
- [ ] Show new requests live when the platform event fires.

## Acceptance

- Approve/reject posts comments, toasts, and refreshes; live arrivals appear.
- Apex tests cover list/save/decide validation (4 tests); Jest covers rows,
  empty state, and wire error.

## Stretch goals

- Add bulk approve for selected rows.
- Add an audit timeline per request.

## Demo

Record triage plus a live arrival as `images/demo/level-2-approval-inbox.gif`
(placeholder until then).
