# 21. Field Service Day Planner

Level: Advanced. Time: 4h. API v67. Branch: `project/21-field-day-planner`.
Prereq: project 18 (`empApi` patterns).

Business scenario A2: a dispatcher views the day's route and schedule on a
map.
Persona: dispatcher.

## What you build

`fieldDayPlanner` on `SchedulingService` (user mode): a `lightning-map`
day/route view of ServiceAppointments, drag-to-reschedule that persists via
Apex, live technician status over `empApi` (`Tech_Status__e`), and
`refreshApex` re-query on change.

## Concepts

| Concept                          | Where you meet it                    |
| -------------------------------- | ------------------------------------ |
| `lightning-map`                  | Route/day markers from appointments  |
| Drag-and-drop collection pattern | Rescheduling from the list onto time |
| `empApi` live status             | Technician pings refresh the board   |
| `refreshApex`                    | Map plus list re-sync after writes   |

## Setup

Deploy the bundle, `SchedulingService.cls`, and the `Tech_Status__e` event.
Seed ServiceAppointments (with City/State for map pins) or the map renders
its empty state.

## Tasks

- [ ] Render the day's appointments on the map and list.
- [ ] Drag an appointment to reschedule and persist it.
- [ ] Receive live tech status and update the board.
- [ ] Refresh both views after every change.

## Acceptance

- Reschedule persists and the map updates; live status arrives.
- Apex tests cover day-plan plus reschedule; Jest covers drag and event paths.

## Stretch goals

- Add route optimization ordering.
- Add a technician utilization strip.

## Demo

Record reschedule plus live status as
`images/demo/level-3-field-day-planner.gif` (placeholder until then).
