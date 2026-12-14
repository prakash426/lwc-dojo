# 15. Agent Console Workspace

Level: Intermediate. Time: 3h. API v67. Branch: `project/15-agent-console-workspace`.
Prereq: project 5 (LMS basics).

Business scenario I2: a 360-degree console with header, SLA countdown,
timeline, and macros.
Persona: contact-center agent.

## What you build

Four siblings synced over the `Agent_Message__c` channel
(`case-selected`, `macro-done`): `agentConsoleWorkspace` (record-view-form
header, LMS publish, `macroexecuted` listener), `slaHeader` (LMS subscriber,
countdown), `caseTimeline` (LMS subscriber, wired tasks, `refreshApex`), and
`macroBar` (imperative `MacroService` runner that logs Tasks and toasts).

## Concepts

| Concept                     | Where you meet it                          |
| --------------------------- | ------------------------------------------ |
| Lightning Message Service   | Sibling sync without a parent bus          |
| Publish/subscribe lifecycle | Connect/disconnect hygiene per widget      |
| Imperative Apex macros      | Close/escalate side effects that log Tasks |
| `refreshApex` on event      | Timeline re-queries after each macro       |

## Setup

Deploy all four bundles, `MacroService.cls`, and the `Agent_Message__c`
channel; arrange the widgets on a console or App page.

## Tasks

- [ ] Select a case in the header and sync all siblings via LMS.
- [ ] Run a macro and log the Task plus toast.
- [ ] Refresh the timeline after each macro without reload.
- [ ] Tick the SLA countdown from LMS time events.

## Acceptance

- Siblings stay in sync; macros log Tasks; timeline refreshes.
- Apex tests cover task list plus macro side effects (5 tests); Jest covers
  every widget.

## Stretch goals

- Add console tab APIs (`openTab`, `focusTab`).
- Add a utility-bar widget for the SLA countdown.

## Demo

Record synced macro execution as
`images/demo/level-2-agent-console-workspace.gif` (placeholder until then).
