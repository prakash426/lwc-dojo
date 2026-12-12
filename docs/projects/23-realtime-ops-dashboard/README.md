# 23. Realtime Ops Dashboard

Level: Advanced. Time: 4h. API v67. Branch: `project/23-realtime-ops-dashboard`.
Prereq: project 18 (`empApi` patterns).

Business scenario A3: a capacity planner drills into live telemetry charts.
Persona: capacity planner / ops analyst.

## What you build

`opsDashboard` on `OpsTelemetryService` (aggregated reads plus a
schedulable emailed PDF snapshot): manual-DOM chart rendering via
`lwc:dom="manual"`, lazy load with pagination, dynamic grouping
(hour/day/region), and live refresh over `empApi` (`Telemetry__e`).
Chart.js loads from the `chartjs` static resource. That resource currently
ships as a documented placeholder (the dashboard renders and aggregates
without it); swapping in the real Chart.js distribution requires Trusted
Mode, and only for that vetted library.

> Trusted Mode warning: Trusted Mode lifts Salesforce security protections
> for the scripts it covers. Use it only for code you trust, keep the
> boundary to the one chart widget, and never mix it with user data
> rendering.

## Concepts

| Concept                  | Where you meet it                            |
| ------------------------ | -------------------------------------------- |
| `lwc:dom="manual"`       | Chart host outside the template renderer     |
| `platformResourceLoader` | Loading Chart.js from a static resource      |
| Data-transform layer     | Jest-covered `aggregate()` feeding the chart |
| Live refresh             | `empApi` subscription plus `refreshApex`     |

## Setup

Deploy the bundle, `OpsTelemetryService.cls`, the `chartjs` static resource,
and the `Telemetry__e` event. Seed telemetry rows for a lively chart.

## Tasks

- [ ] Render grouped telemetry with lazy pagination.
- [ ] Refresh live when telemetry events arrive.
- [ ] Email the scheduled PDF snapshot.
- [ ] Document the Trusted Mode boundary for the chart widget.

## Acceptance

- Charts render grouped data; live events refresh; snapshot emails.
- Jest covers the `aggregate()` transform; Apex covers reads plus email.

## Stretch goals

- Add drill-down from a chart point to source rows.
- Add the real Chart.js distribution behind Trusted Mode.

## Demo

Record live grouping as `images/demo/level-3-realtime-ops-dashboard.gif`
(placeholder until then).
