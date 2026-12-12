# 9. Download Center (LWS-Clean Files)

Level: Beginner. Time: 1h. API v67. Branch: `project/09-download-center`.
Prereq: project 6.

Business scenario B3: a coordinator exports the intake list as CSV.
Persona: operations coordinator.

## What you build

`downloadCenter` on cacheable `ProjectController.getProjects`: a datatable of
`Project__c` rows with a CSV export built from `Blob` plus
`URL.createObjectURL`. Never `data:` URIs: Lightning Web Security blocks
them at v67 and the download fails silently.

## Concepts

| Concept                      | Where you meet it                        |
| ---------------------------- | ---------------------------------------- |
| `Blob` + object URLs         | The only LWS-clean download path         |
| CSV builder via `c/utilsLib` | Shared, tested CSV formatting            |
| Cacheable Apex               | Fast list reads                          |
| LWS ESLint rules             | `npm run lint` proves the download clean |
| Empty state                  | Graceful zero-row export                 |

## Setup

Deploy the bundle, `ProjectController.cls`, and the `Project__c` object; add
to Home or an App page.

## Tasks

- [ ] List projects in a datatable.
- [ ] Export the visible rows as CSV with `text/csv` MIME.
- [ ] Revoke the object URL after download (no leaks).
- [ ] Pass `npm run lint` with the LWC security rules.

## Acceptance

- CSV downloads with correct MIME and content; lint clean.
- Jest asserts the `createObjectURL` path.

## Stretch goals

- Export only filtered rows.
- Add a filename with the export date.

## Demo

Record export-to-CSV as `images/demo/level-1-download-center.gif`
(placeholder until then).
