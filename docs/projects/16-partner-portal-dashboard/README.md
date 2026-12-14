# 16. Partner Portal Dashboard

Level: Intermediate. Time: 3h. API v67. Branch: `project/16-partner-portal-dashboard`.
Prereq: project 11.

Business scenario I3: a partner sees only their account's cases, proposals,
and files.
Persona: partner sales rep (Experience Cloud).

## What you build

`partnerPortalDashboard` (Experience targets) on sharing-safe
`PortalService` (`with sharing` + `WITH USER_MODE`): breadcrumb nav, case
list, record-view-form detail, file list with preview links, and a Flow
launch button. Sharing tests prove no cross-account leakage.

## Concepts

| Concept                     | Where you meet it                         |
| --------------------------- | ----------------------------------------- |
| Experience Builder exposure | Community page targets in the meta file   |
| Sharing-safe Apex           | Account-scoped queries, verified by tests |
| Record forms + breadcrumbs  | Portal navigation patterns                |
| Flow launch from LWC        | Handing off to declarative automation     |

## Setup

Deploy the bundle plus `PortalService.cls`; expose on an Experience site
(scratch settings enable Communities/ExperienceBundle); verify with a
partner user, never as admin.

## Tasks

- [ ] List only the running partner's account cases.
- [ ] Show case detail plus its files with previews.
- [ ] Launch the support Flow from the dashboard button.
- [ ] Prove account B sees nothing of account A.

## Acceptance

- Portal renders scoped data; sharing tests pass including no-leakage.
- Jest covers table render plus the wire-error alert.

## Stretch goals

- Add sharing-set setup documentation for the site.
- Add a proposal list alongside cases.

## Demo

Record the partner view as
`images/demo/level-2-partner-portal-dashboard.gif` (placeholder until then).
