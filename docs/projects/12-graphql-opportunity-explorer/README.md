# 12. GraphQL Opportunity Explorer

Level: Intermediate. Time: 2h. API v67. Branch: `project/12-graphql-opportunity-explorer`.
Prereq: project 10.

Business scenario I1: a rep browses opportunities, line items, and accounts
in one view.
Persona: sales rep.

## What you build

`graphqlOppExplorer`: a single `@wire(graphql)` relational query from
`lightning/graphql` (v2 online) replaces N wire adapters; results render in
a `lightning-tree-grid` with client-side search, `refreshGraphQL`, and an
empty state. `OppExplorerService.getOpportunities` (cacheable, user mode)
ships as the fallback for orgs without the GraphQL API.

## Concepts

| Concept                   | Where you meet it                         |
| ------------------------- | ----------------------------------------- |
| `@wire(graphql)`          | One relational round trip vs N wires      |
| Edge/node mapping         | Turning GraphQL edges into tree-grid rows |
| `refreshGraphQL`          | Re-query after edits                      |
| `{ data, errors }` arrays | Errors render as an alert, never silent   |

## Setup

Deploy the bundle plus the fallback service. Needs an org with the GraphQL
API for the live path; otherwise the fallback service covers reads.

## Tasks

- [ ] Render opportunities with nested line items in one query.
- [ ] Filter rows by client-side search key.
- [ ] Refresh the query from the refresh button.
- [ ] Surface query errors as an alert naming the failure.

## Acceptance

- Single query renders the tree; refresh works; errors alert.
- Jest covers edge mapping, search filter, and the error branch.

## Stretch goals

- Add server-side pagination to the query.
- Add an account rollup header above the tree.

## Demo

Record explore plus refresh as
`images/demo/level-2-graphql-opportunity-explorer.gif` (placeholder until then).
