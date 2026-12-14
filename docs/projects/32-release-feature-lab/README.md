# 32. Release-Gated Feature Lab

Level: Architect. Time: 2h. API v67. Branch: `project/32-release-feature-lab`.
Covers batch themes: **design-system showcase** (SLDS patterns, zero-JS accordions, HMR demo).

Business scenario R3: team previews upcoming LWC features safely per channel.
Persona: release engineer.

## Architecture

- LWC `featureLab`: grouped `<details>` accordions (zero JS), Component Preview embed notes, HMR loop demo card, Error Console triage runbook section.
- Apex `FeatureFlagService.getFlags(channel)`: returns channel-gated flags (cacheable, user mode); preview channel unlocks Beta flags.
- Release Manager Standard/preview channels: validate one Beta feature per preview scratch with rollback notes in README appendix.

```mermaid
sequenceDiagram
participant R as Release engineer
participant F as featureLab
participant A as FeatureFlagService
participant S as Preview scratch org
R->>F: Open lab (channel=preview)
F->>A: getFlags(channel)
A-->>F: {complexExprBeta: true, ...}
F->>S: HMR edit -> instant preview
S-->>F: grouped details render, no reload
R->>F: Seed non-fatal error -> Error Console runbook
```

## Tasks

- [ ] Open the lab on the preview channel and confirm Beta flags.
- [ ] Validate one Beta feature in a preview scratch with rollback notes.
- [ ] Seed a non-fatal error and triage it via the Error Console runbook.
- [ ] Demo the HMR loop on a grouped `<details>` accordion.

## Acceptance

- Preview scratch validates one Beta feature with rollback notes.
- Error Console runbook resolves the seeded error; Jest covers flag states.

## Stretch goals

- Add a release-calendar panel per channel.
- Gate a second component behind a new flag.

## Demo

Record the lab tour as `images/demo/level-4-release-feature-lab.gif`
(placeholder until then).
