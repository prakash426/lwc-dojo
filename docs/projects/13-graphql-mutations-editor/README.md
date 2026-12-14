# 13. GraphQL Mutations: Inline Opp Editor

Level: Intermediate. Time: 3h. API v67. Branch: `project/13-graphql-mutations-editor`.
Prereq: project 12.

Business scenario I1: a rep edits opportunities inline without Apex round
trips.
Persona: sales rep.

## What you build

`graphqlOppEditor`: `executeMutation` create/update/delete with explicit
`errors?.length` checks (a non-empty errors array is a failure even with
partial data), `refreshGraphQL` re-sync after writes, inline datatable edit,
a create panel, and a delete row action. `OppEditorFallback` covers
degraded-mode writes where mutations are unavailable.

## Concepts

| Concept                 | Where you meet it                             |
| ----------------------- | --------------------------------------------- |
| `executeMutation`       | CUD with zero Apex                            |
| `errors?.length` checks | Partial-data responses still fail loudly      |
| Selection rules         | No child relationships in mutation selections |
| `refreshGraphQL`        | Reads re-sync after every write               |

## Setup

Deploy the bundle plus the fallback class. Needs the GraphQL API for the
live mutation path.

## Tasks

- [ ] Edit a row inline and persist via mutation.
- [ ] Create an opportunity from the create panel.
- [ ] Delete via row action with confirm.
- [ ] Alert on non-empty errors arrays, including partial-data cases.

## Acceptance

- Edit/create/delete round-trip with no Apex; errors toast and alert.
- Jest covers row mapping, the errors-array alert, and `checkErrors` branches.

## Stretch goals

- Add optimistic UI with rollback on mutation failure.
- Batch multi-row edits into one mutation.

## Demo

Record inline edit plus create as
`images/demo/level-2-graphql-mutations-editor.gif` (placeholder until then).
