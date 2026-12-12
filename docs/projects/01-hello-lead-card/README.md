# 1. Hello Lead Card

Level: Beginner. Time: 1h. API v67. Branch: `project/01-hello-lead-card`.
Prereq: none. This is the starting line of the Dojo.

Business scenario B1 (web-to-lead): an SDR opens a Lead and sees a friendly
greeting card instead of a wall of fields.
Persona: SDR at an SMB home-improvement seller.

## What you build

`helloLeadCard`: a card that greets the Lead by name via Lightning Data
Service, and falls back to a `lightning-illustration` when no record (or no
name) is available. No Apex.

## Concepts

| Concept                       | Where you meet it                              |
| ----------------------------- | ---------------------------------------------- |
| `@api recordId`               | The record context App Builder hands the card  |
| `getRecord` + `getFieldValue` | Reading Lead Name/Company with zero Apex       |
| `lwc:if` / `lwc:else`         | Greeting vs illustration fallback              |
| Nullish-default getters       | `leadName ?? 'there'` keeps the template clean |

## Setup

Deploy the bundle, then drop it on a Lead record page (live greeting) and on
Home with no recordId (fallback state).

## Tasks

- [ ] Render `Hello, <First Last>!` plus the company line for a Lead record.
- [ ] Show the illustration fallback when `recordId` is blank.
- [ ] Show the error panel path when the wire errors.
- [ ] Keep the greeting readable when Company is blank.

## Acceptance

- Card renders the Lead name or the illustration; nothing renders blank.
- Jest covers the name case and the fallback case.

## Stretch goals

- Add a Builder-exposed greeting prefix (`@api greetingPrefix`).
- Localize the greeting with a second template branch.

## Demo

Record the card on a Lead page and on Home, save as
`images/demo/level-1-hello-lead-card.gif` (placeholder until then).
