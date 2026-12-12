# 31. LWC Beyond Salesforce (Lightning Out 2.0)

Level: Architect. Time: 3h. API v67. Branch: `project/31-lightning-out-embed`.
Covers batch themes: **micro-frontend composition** (LO2 widget in external host).

Business scenario R1/R3: embed consent widget + deal-risk card in external web app.
Persona: B2B app team dev.

## Architecture

- LWC `lo2Embed`: consent summary + deal-risk card, light DOM, SLDS styling-hook overrides for host theming.
- Exposed via `<lightning-out-application>` declarative tag; auth via OAuth 2.0 `/services/oauth2/singleaccess` opaque tokens + External Client App (`web` scope); CORS allowlist.
- No Aura, no session ID, guest blocked by design.
- `sites/lo2-demo/index.html`: plain HTML host template. Replace `host`, the org endpoint, and `OPAQUE_TOKEN`, serve the file, and confirm the widget mounts on the `ready` event; guest (unauthenticated) loads stay blocked by design.

```mermaid
sequenceDiagram
participant H as External host page
participant O as OAuth singleaccess
participant L as lightning-out-application
participant W as lo2Embed (LWC)
participant A as ConsentService / Opp API
H->>O: OAuth web flow (ECA web scope)
O-->>H: opaque access token
H->>L: <lightning-out-application> + token
L->>W: mount lo2Embed
W->>A: consent + opp reads (user mode)
A-->>W: data
W-->>H: rendered widget (SLDS hooks themed)
```

## Tasks

- [ ] Create the External Client App (`web` scope) plus CORS allowlist.
- [ ] Mount `lo2Embed` in the host page with an opaque token.
- [ ] Theme the widget through SLDS styling hooks.
- [ ] Confirm guest access stays blocked.

## Acceptance

- Widget renders in a plain HTML host with auth; guest blocked by design.
- Jest covers theme plus contact props; `Lo2TokenCheck` Apex tested.

## Stretch goals

- Add a second embeddable card (deal-risk).
- Add a token-refresh flow for long sessions.

## Demo

Record the external host render as `images/demo/level-4-lightning-out-embed.gif`
(placeholder until then).
