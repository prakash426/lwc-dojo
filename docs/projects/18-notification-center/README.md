# 18. Notification Center (Custom Notifications)

Level: Intermediate. Time: 2h. API v67. Branch: `project/18-notification-center`.
Prereq: project 11.

Business scenario I1/I2: approvers and agents get live in-app notifications.
Persona: sales manager + agent.

## What you build

`notificationCenter`: an `empApi` subscription
(`Notification_Event__e`) feeds a badge counter; `lwc:on` wires per-type
click handlers (approvals deep-link to the record, info opens a modal
detail); mark-all-read clears the badge. `NotificationService.send` delivers
via `Messaging.CustomNotification`.

## Concepts

| Concept               | Where you meet it                     |
| --------------------- | ------------------------------------- |
| `lightning-emp-api`   | Live event stream into the badge      |
| `lwc:on` handler maps | Per-type click behavior, one template |
| Custom notifications  | `Messaging.CustomNotification` sends  |
| NavigationMixin       | Deep-linking to the source record     |

## Setup

Deploy the bundle plus `NotificationService.cls` and the platform event.
Create a CustomNotificationType in the org for the live send path (the Apex
send test documents this dependency).

## Tasks

- [ ] Increment the badge as events arrive live.
- [ ] Deep-link approval notifications to their records.
- [ ] Open info notifications in a modal detail view.
- [ ] Clear the badge with mark-all-read.

## Acceptance

- Badge increments live; deep-links land; modal marks read.
- Jest covers badge wiring, detail-read, and mark-all-read; Apex covers send
  validation (2 tests).

## Stretch goals

- Add push delivery alongside in-app.
- Group notifications by type with counts.

## Demo

Record live badge plus deep-link as
`images/demo/level-2-notification-center.gif` (placeholder until then).
