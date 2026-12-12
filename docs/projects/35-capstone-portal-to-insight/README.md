# 35. Capstone C: Portal-to-Insight (Platform)

Level: Capstone. Time: 6h. API v67. Branch: `project/35-capstone-portal-to-insight`.
Covers batch themes: **Experience Cloud portal widgets** + **analytics dashboard** + **micro-frontend composition** + **full end-to-end demo app** (platform leg).

Composes projects 16, 23, 25, 28, 30. No new objects.
Demo: portal -> consent -> telemetry -> dashboard; one unlocked package.

## Architecture

- `portalToInsight`: Experience Builder page composition: SSR catalog front door (light DOM, guarded window), consent-gated portal widgets (project 28), ops dashboard tiles with Trusted-Mode chart boundary, LO2 external widget slot.
- Apex `PortalInsightService`: consent check + aggregated telemetry (user mode, cacheable).
- Packaging: single unlocked package version installs portal + SSR + Out 2.0.

```mermaid
sequenceDiagram
participant P as Partner (Experience Cloud)
participant S as SSR catalog (light DOM)
participant G as Consent gate (project 28)
participant D as Ops dashboard tiles
participant O as LO2 widget (external)
P->>S: Browse catalog (SSR HTML, SEO)
S->>G: Check consent (PortalInsightService)
G-->>S: granted
S->>D: Load telemetry aggregates
D-->>P: Charts (Trusted Mode boundary)
P->>O: Embedded widget (OAuth singleaccess)
```

## Tasks

- [ ] Open the SSR catalog front door as a guest (project 25).
- [ ] Gate portal widgets behind consent (projects 16, 28).
- [ ] Load telemetry tiles with the Trusted-Mode boundary (project 23).
- [ ] Embed the external LO2 widget slot (projects 30, 31).

## Acceptance

- One package installs portal plus SSR plus Out 2.0; demo runs end to end.
- Full Jest green; `PortalInsightService` Apex tested.

## Stretch goals

- Ship the unlocked package version for real.
- Add portal analytics on widget usage.

## Demo

Record the full platform run as
`images/demo/level-4-capstone-portal-to-insight.gif` (placeholder until then).
