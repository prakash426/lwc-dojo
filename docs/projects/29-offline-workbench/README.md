# 29. EX-Rated Offline Workbench

Level: Architect. Time: 5h. API v67. Branch: `project/29-offline-workbench`.
Covers batch themes: **admin toolkit** (threshold admin) + offline-first field pattern at scale.

Business scenario R2: hazardous-zone equipment checks offline + trending.
Persona: field technician (EX zones) + reliability engineer.

## Architecture

- LWC `offlineWorkbench`: reading entry form (explicit fields, statically analyzable), queued-draft list (SmartStore pattern), threshold breach banner, sync/conflict UI.
- Online: `CheckSyncService` upserts readings (user mode), creates Case on threshold breach.
- Offline: drafts queue locally; on reconnect, push + resolve conflicts (server-wins with user confirm).
- Briefcase Builder: `Parameter_Reading__c` (plus WorkOrder from project 22), sized inside the 50K/object, 5 briefcases, 10 rules, 3 levels caps.
- Uses `lightning/uiGraphQLApi` v1 + explicit-field `getRecord` only (never by-layout, never graphql v2 offline).

```mermaid
sequenceDiagram
participant T as Technician (offline)
participant W as offlineWorkbench
participant Q as Draft Queue (SmartStore)
participant S as CheckSyncService
participant DB as Parameter_Reading__c / Case
T->>W: Enter reading (value=95, limit=90)
W->>Q: enqueue draft
Note over T,Q: Airplane mode
T->>W: Reconnect + Sync
W->>S: syncReadings(drafts)
S->>DB: upsert readings (user mode)
S->>DB: insert Case (threshold breach)
S-->>W: {synced, conflicts}
W-->>T: Show synced + conflict resolution UX
```

## Tasks

- [ ] Enter readings offline with threshold breach flags.
- [ ] Queue drafts and show the breach banner.
- [ ] Sync on reconnect and open a Case per breach.
- [ ] Resolve sync conflicts with server-wins plus user confirm.

## Acceptance

- Offline readings queue and trend; breach raises a Case.
- Jest covers threshold plus sync-conflict logic; Apex covers sync payloads.

## Stretch goals

- Add PI Vision style trend embeds behind a CSP allowlist.
- Add upgrade-safe extension points for new reading types.

## Demo

Record offline entry plus sync as `images/demo/level-4-offline-workbench.gif`
(placeholder until then).
