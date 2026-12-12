# 7. Dynamic Event Playground (`lwc:on`)

Level: Beginner. Time: 1h. API v67. Branch: `project/07-dynamic-event-playground`.
Prereq: project 6.

Business scenario B3 follow-up: a coordinator toggles edit/preview modes on
an intake list without a template rewrite.
Persona: operations coordinator.

## What you build

`eventPlayground`: one template with two handler maps. Flipping the mode
swaps the `lwc:on` event map, rewiring every row from preview handlers to
edit handlers. Rows come from `getRecords`, or from sample data when no
`recordIds` are passed.

## Concepts

| Concept                      | Where you meet it                             |
| ---------------------------- | --------------------------------------------- |
| `lwc:on` event maps          | Mode switching with zero template duplication |
| `getRecords`                 | Multi-record reads by ID list                 |
| Single-template dual-mode UI | Preview and edit share markup                 |
| `lightning-empty-state`      | Empty list state                              |

## Setup

Deploy the bundle; optionally pass `recordIds` for live rows, else sample
rows render so the playground works on any org.

## Tasks

- [ ] Render the intake list in preview mode.
- [ ] Toggle to edit mode and rewire all row handlers.
- [ ] Prove both handler maps fire from the same template.
- [ ] Show the empty state with zero rows.

## Acceptance

- Mode toggle rewires handlers with no template duplication.
- Jest asserts both handler maps fire.

## Stretch goals

- Add a third read-only audit mode.
- Persist the mode per user.

## Demo

Record the mode toggle as `images/demo/level-1-dynamic-event-playground.gif`
(placeholder until then).
