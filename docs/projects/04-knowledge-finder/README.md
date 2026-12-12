# 4. Knowledge Self-Help Finder

Level: Beginner. Time: 2h. API v67. Branch: `project/04-knowledge-finder`.
Prereq: project 2.

Business scenario B2: a customer types a question, reads articles, and
escalates only if stuck.
Persona: customer (finder) + support agent (receives the escalation term).

## What you build

`knowledgeFinder` on cacheable `KnowledgeSearchController.search` plus the
`SearchTerm__c` message channel: a debounced search box, a
`lightning-accordion` article viewer, LMS publishing of the search term, and
`lwc:on` dynamic handlers for result actions.

## Concepts

| Concept                      | Where you meet it                                 |
| ---------------------------- | ------------------------------------------------- |
| Debounce via `c/utilsLib`    | One search per typing pause, not per keystroke    |
| `@wire` + imperative refresh | Reactive results that re-query on demand          |
| `lightning-accordion`        | Expandable article viewer                         |
| LMS publish                  | Sending the term to the case composer (project 5) |
| `lwc:on` event maps          | Result actions without template if-chains         |

## Setup

Deploy the bundle, `KnowledgeSearchController.cls`, and the `SearchTerm__c`
channel. Enable Knowledge with at least one published article (scratch
settings ship in `config/project-scratch-def.json`).

## Tasks

- [ ] Debounce keystrokes so search fires once per pause.
- [ ] Render results in an accordion with empty-results text.
- [ ] Publish the term over LMS on every committed search.
- [ ] Wire result actions through an `lwc:on` handler map.

## Acceptance

- Typing fast fires one search; articles expand; the term reaches project 5.
- Jest covers debounce timing plus empty results.

## Stretch goals

- Add article feedback buttons (helpful / not helpful).
- Highlight the matched term inside result snippets.

## Demo

Record search-to-article as `images/demo/level-1-knowledge-finder.gif`
(placeholder until then).
