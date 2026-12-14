# 14. Shared Cart State (State Management)

Level: Intermediate. Time: 2h. API v67. Branch: `project/14-shared-cart-state`.
Prereq: project 12.

Business scenario I1/I3: the line-item list and the opportunity summary stay
in sync.
Persona: sales rep + partner portal user.

## What you build

A `stateStore` module singleton as the single source of truth:
`cartList` (wired `CartService.getCartLines` seed, inline qty edit, remove
action) and `cartSummary` (totals subscriber) sync with zero server refetch,
replacing event ping-pong. `cartApp` composes both and listens for
`cartupdate` custom events.

## Concepts

| Concept                      | Where you meet it                        |
| ---------------------------- | ---------------------------------------- |
| LWC State Management pattern | Shared module object across siblings     |
| Subscribe/notify             | Summary re-renders on list edits         |
| Defensive copies             | State never leaks mutable references     |
| Custom events                | `cartupdate` for composition-level hooks |

## Setup

Deploy all four bundles plus `CartService.cls`; place `cartApp` on an App
page.

## Tasks

- [ ] Seed shared state from wired Apex lines.
- [ ] Edit a quantity and watch the summary update with no refetch.
- [ ] Remove a line from either component consistently.
- [ ] Fire `cartupdate` so parents can react.

## Acceptance

- Edits in the list update the summary with zero server calls.
- Jest covers wire-to-state load, subscriber sync, and the custom event.

## Stretch goals

- Add undo for the last cart change.
- Persist the cart across page reloads.

## Demo

Record synced editing as `images/demo/level-2-shared-cart-state.gif`
(placeholder until then).
