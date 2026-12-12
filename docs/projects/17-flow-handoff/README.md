# 17. Flow Handoff: Quote-to-Approval Flow

Level: Intermediate. Time: 2h. API v67. Branch: `project/17-flow-handoff`.
Prereq: project 11 (reuses `Approval_Request__c`).

Business scenario I1: a rep edits quote fields on the record, previews
client-side discount math, and jumps into a screen flow with context.
Persona: sales rep.

## What you build

`flowHandoff` (record-edit-form, `getRecord` preview, nav-to-flow one-liner
via `standard__flow` plus `flow__`-prefixed state, Builder design props)
plus `discountFlowAction`, an LWC local flow action
(`lightning__FlowAction`) that computes discount totals inside the flow with
no server round trip. `QuoteApprovalService.createApprovalRequest` creates
the Pending request the flow approves.

## Concepts

| Concept                      | Where you meet it                      |
| ---------------------------- | -------------------------------------- |
| Nav-to-flow one-liner        | `standard__flow` + `flow__` state keys |
| LWC local flow actions       | Client-side flow logic, no Apex call   |
| Action input/output contract | Tested like an API boundary            |
| Record edit form             | Prefilled context for the flow         |

## Setup

Deploy both bundles plus `QuoteApprovalService.cls`. Then build the screen
flow declaratively in Setup (no flows ship in `force-app` yet): add the
`discountFlowAction` local action, expose an input for the discount, and
note its API name in the component's design props.

## Tasks

- [ ] Open the flow prefilled from the record context.
- [ ] Compute discount math in-flow with zero Apex calls.
- [ ] Create the Pending approval request for the flow to decide.
- [ ] Clamp 0-100 and guard non-numeric input in the action.

## Acceptance

- Flow opens prefilled; math is instant and server-free; request created.
- Jest covers the action contract (valid math, clamp, non-numeric guard);
  Apex tests cover request creation (3 tests).

## Stretch goals

- Ship the screen flow as metadata in `force-app/main/default/flows`.
- Add a second local action for tax math.

## Demo

Record record-to-flow handoff as `images/demo/level-2-flow-handoff.gif`
(placeholder until then).
