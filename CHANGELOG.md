# Changelog

All notable changes to LWC Dojo are documented here.

## [Unreleased]

- Renamed project to LWC Dojo (slug lwc-dojo).
- Renamed GitHub repo `prakash426/practicelwc` to `prakash426/lwc-dojo` so the remote matches the project name (2026-12-12). Old repo URLs redirect.
- Hardening pass: Jest went from 22 failing suites to 46/46 green (147 tests), coverage 93/74/91/95 against the enforced 70 gate.
- Completion pass: fixed the invalid `lightning__ApplicationPage` target in `lo2Embed`, added the missing `friendlyMessage` API to `errorPanel`, replaced invalid `lightning-tile` description attributes in `omnichannelHub`, and added the missing `chartjs` static resource deploy.
- Jest health: coverage config now extends the sfdx-lwc-jest paths so the 70 gate is really enforced (a bare glob silently reported 0%); all suites migrated off deprecated `register*` wire adapters to `create*` adapters with zero warnings.
- UTAM lane is real: page objects match shipped `data-*` hooks, the quote-to-cash journey drives them with a skip-without-org guard, and the opt-in WebdriverIO setup is documented.
- Docs: all 35 project guides expanded to the full template (scenario, persona, concepts, tasks, acceptance, stretch, demo); added the missing project 24 TypeScript authoring source; fixed stale branch names, channel names, test counts, and manifest matrices; marked `exercise/*` starters as roadmap.
- Setup hardening (Intel-Mac proofing): added `.nvmrc` (Node 20, matching CI), tightened engines to `>=18.18.0` (the strictest direct dep), verified every native transitive dep ships a darwin-x64 build, and documented the Intel vs Apple Silicon `sf` installer choice in setup plus troubleshooting.
- Ignore-file audit: narrowed `.forceignore` to deploy-relevant paths with per-rule comments; brought `utam/` under ESLint with its WebdriverIO/Jasmine globals instead of ignoring it; extended Prettier coverage to `utam/`, `sites/`, and docs TypeScript; scoped the LWC HTML parser override to `force-app` so plain HTML is parsed correctly.
- Truth-in-docs fixes: curriculum layout and shared-utils sections now match the shipped tree (no phantom `jest-sa11y-setup.js`, `social-preview.png`, `ldsUtils`, `SecurityBase`, or `TestDataFactory`); removed the last absolute-path example and a diagram typo.
- CI repair: the `secrets` context in the deploy job's `if` made every workflow run fail at load since November; a `check-deploy` gate job now publishes the decision via outputs instead.
- Fixed real component bugs: Beta `lightning-empty-state` / `lightning-illustration` attributes, `recordHeaderWidgets` boolean defaults (LWC1099), imperative `getRecord` misuse in `offlineTechApp`, dead code removal, shared-state defensive copies.
- Apex: added `RoutingRestTest` plus missing coverage and validation across services; `QuotePdfService` scheduler and email paths made real.
- Added missing deploy metadata: `Consent__c`, `Identity_Event__c`, `Parameter_Reading__c`, five platform events, `caseThread__c` channel, `Opportunity.Discount_Percent__c`, Knowledge scratch settings; fixed `SearchTerm__c` channel name mismatch.
- Repaired CI gates: added `package-lock.json`, installed and configured the LWC ESLint preset (flat config), added the Prettier XML plugin, formatted the repo.

## [1.0.0] - 2026-11-07

- Initial curriculum release: 35 projects across 4 levels (API v67).
- Level 1 Beginner (1-9): first components, LDS, record forms, wizard, `lwc:on`, LWS-clean downloads.
- Level 2 Intermediate (10-18): imperative Apex, approvals, GraphQL reads and mutations, shared state, console, portal, Flow handoff, notifications.
- Level 3 Advanced (19-27): CPQ wizard, quote PDF, field planner, offline app, ops dashboard, TypeScript grid, SSR catalog, UTAM track, secure file hub.
- Level 4 Architect and Capstones (28-35): identity and consent, offline workbench, omnichannel hub, Lightning Out 2.0, feature lab, three end-to-end capstones.
