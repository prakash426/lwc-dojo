# 30. Omnichannel Support Hub

Level: Architect. Time: 5h. API v67. Branch: `project/30-omnichannel-hub`.
Covers batch themes: **integration (REST/Platform Events/CDC)** + **analytics dashboard** (routing + volume tiles).

Business scenario R3: dynamic-sharing hub unifying bot, console, portal.
Persona: enterprise architect + agent.

## Architecture

- LWC `omnichannelHub`: channel tiles (bot/console/portal counts), routing queue (datatable with Route row action), live event feed via `lightning-emp-api` (platform event `Routing_Event__e`), refresh-on-event via `refreshApex`.
- Apex `RoutingService`: `routeCase` (queue assignment, user mode), `publishRoutingEvent` (EventBus), plus `@RestResource RoutingRest` for external bot posts.
- Live refresh comes from the `Routing_Event__e` platform event; the hub re-queries with `refreshApex` on arrival.
- Queue queries run `with sharing` plus user mode so agents see only their records.

```mermaid
sequenceDiagram
participant B as Bot / External REST
participant R as RoutingRest / RoutingService
participant E as Routing_Event__e (PE)
participant H as omnichannelHub (empApi)
B->>R: POST /route {caseId, skill}
R->>R: routeCase (user mode, queue match)
R->>E: EventBus.publish
E-->>H: empApi notify
H->>H: refresh queue + analytics tiles
```

## Tasks

- [ ] Render per-channel tiles from the live queue.
- [ ] Route a case from the row action and refresh.
- [ ] Post a route request through the REST endpoint.
- [ ] Confirm the platform event refreshes the hub live.

## Acceptance

- Bot triage routes; hub respects sharing; tiles match the queue.
- Jest covers stats, refresh-on-event, and row-action routing; Apex covers
  the routing matrix plus REST.

## Stretch goals

- Add a bot-handoff transcript panel.
- Add CRM Analytics deal-intelligence embeds.

## Demo

Record route plus live refresh as `images/demo/level-4-omnichannel-hub.gif`
(placeholder until then).
