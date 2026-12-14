# 24. TypeScript LWC: Typed Data Grid

Level: Advanced. Time: 3h. API v67. Branch: `project/24-typescript-data-grid`.
Prereq: project 2 (datatables).

Business scenario A3: the ops team needs a type-safe reusable grid.
Persona: ops analyst + platform dev.

> Developer Preview: TypeScript authoring is not GA. Author `.ts` locally,
> compile to `.js` with `tsc`, and deploy only the JS. The platform stores
> JavaScript. Never ship `.ts` to an org (`**/*.ts` is forceignored).

## What you build

`typedDataGrid`: a reusable grid with typed `@api` columns, client-side
search with typed event handling, and `TypedGridService` (generic,
cacheable, user mode) behind it. The authoring source is
[`typedDataGrid.ts`](typedDataGrid.ts) beside this guide; the deployable
bundle ships the compiled `typedDataGrid.js` only.

## Concepts

| Concept                | Where you meet it                               |
| ---------------------- | ----------------------------------------------- |
| `.ts` authoring        | Types for rows, columns, and events             |
| `event.target` casts   | `@salesforce/lightning-types` narrowing pattern |
| Compile-to-JS workflow | `tsc` locally, deploy JS only                   |
| Generic Apex           | One service serving any SObject grid            |

## Setup

Install `typescript` plus `@salesforce/lightning-types`, enable the TS
preview flag in the Extension Pack (key name varies by version), compile the
`.ts` beside this guide, and deploy the bundle with the emitted JS.

## Tasks

- [ ] Author the grid in TypeScript with row/column interfaces.
- [ ] Cast `event.target` for the search input (no `any` leaks).
- [ ] Compile clean with `tsc` and deploy JS only.
- [ ] Filter rows through the typed search getter.

## Acceptance

- `tsc` clean; deployed bundle is JS-only; typed handlers work.
- Jest runs unchanged against the compiled JS.

## Stretch goals

- Type the Apex wire response end to end.
- Add column-type plugins (currency, date, badge).

## Demo

Record typed search as `images/demo/level-3-typescript-data-grid.gif`
(placeholder until then).
