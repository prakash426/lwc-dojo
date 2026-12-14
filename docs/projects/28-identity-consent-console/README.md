# 28. Multi-Brand Identity + Consent Console

Level: Architect. Time: 4h. API v67. Branch: `project/28-identity-consent-console`.
Covers batch themes: **admin toolkit** + **design-system showcase** (consent toggles, audit table).

Business scenario R1: privacy officer manages consent across brands at scale.
Persona: platform architect + privacy officer.

## Architecture

- LWC `identityConsentConsole`: brand picker, consent toggle matrix (per Contact x purpose), Shield event-log viewer.
- Reads plus audit via Apex `ConsentService` (with sharing, user mode); toggles persist through `ConsentService.logIdentityEvent`, which writes the audit row.
- Brand segregation enforced in Apex (brand filter on every query) + verified by sharing tests.
- CSP-safe: no inline scripts, SLDS styling hooks only.

```mermaid
sequenceDiagram
participant U as Privacy Officer
participant C as identityConsentConsole
participant A as ConsentService (Apex)
participant DB as Consent__c / Identity_Event__c
U->>C: Toggle consent (brand B, Marketing)
C->>A: logIdentityEvent(contactId, purpose, action)
A->>DB: insert Identity_Event__c (user mode)
A-->>C: audit id
C->>A: getConsents(brand)
A->>DB: SELECT ... WHERE Brand__c=:brand (user mode)
```

## Tasks

- [ ] Switch brands and load the per-contact consent matrix.
- [ ] Toggle opt-in/out with toast confirmation.
- [ ] Verify every change lands an audit row in `Identity_Event__c`.
- [ ] Verify brand B admins see zero brand A rows.

## Acceptance

- Consent change audits to Identity_Event__c.
- Brand B admin cannot see brand A data (Apex sharing tests).
- Jest covers toggle matrix (opt-in/out/error).

## Stretch goals

- Add consent-purpose versioning with history.
- Add a Shield event-log viewer panel.

## Demo

Record brand switch plus toggle as
`images/demo/level-4-identity-consent-console.gif` (placeholder until then).
