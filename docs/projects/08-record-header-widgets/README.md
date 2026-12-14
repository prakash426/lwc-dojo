# 8. Record Header Widgets

Level: Beginner. Time: 1h. API v67. Branch: `project/08-record-header-widgets`.
Prereq: project 1.

Business scenario B1/B2: at-a-glance SLA countdown plus health score on
Lead/Case headers.
Persona: SDR + support agent.

## What you build

`recordHeaderWidgets`: Builder-configurable header widgets using
`lightning-record-view-form` and explicit-field `getRecord`, SLDS styling
hooks for theming, and `lightning-illustration` no-data states. Every `@api`
config prop carries a description so the widget stays Agentforce
discoverable.

## Concepts

| Concept                    | Where you meet it                           |
| -------------------------- | ------------------------------------------- |
| Design attributes          | `@api` props configured per page in Builder |
| Prop descriptions          | Agentforce discoverability for Setup agents |
| SLDS styling hooks         | Theming without custom CSS                  |
| Explicit-field `getRecord` | Offline-safe reads (see project 22)         |

## Setup

Deploy the bundle; drop on any Lead/Case record page and configure the
threshold props in App Builder.

## Tasks

- [ ] Render SLA countdown from record fields.
- [ ] Render health score with hook-driven coloring.
- [ ] Expose thresholds as described Builder props.
- [ ] Show illustration states for blank/overdue data.

## Acceptance

- Drops on any record page; props documented; states render per data.
- Jest covers each prop including overdue plus blank.

## Stretch goals

- Add a compact console-friendly density.
- Add a second widget for Opportunity close-date risk.

## Demo

Record Builder config plus states as
`images/demo/level-1-record-header-widgets.gif` (placeholder until then).
