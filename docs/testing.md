# Testing guide

LWC Dojo uses a three layer pyramid: Jest unit tests, Apex tests, and UTAM end to end journeys.

```mermaid
flowchart TB
    UTAM["UTAM journeys (few, slow)\nquote-to-cash, finder-to-field-fix"] --> APEX["Apex tests (service logic)\nrun in scratch org"]
    APEX --> JEST["Jest unit tests (many, fast)\nrun on every commit"]
```

## Jest (LWC unit tests)

- Every component ships a `__tests__` suite (46 suites, 147 tests, one per bundle including `utilsLib` and `stateStore`).
- Run all: `npm run test:unit`. Watch mode: `npm run test:watch`.
- Coverage runs with the unit suite: about 93% statements, 74% branches, 91% functions, 95% lines. The 70% gate in `jest.config.js` is enforced, so a coverage drop fails the run. The config extends the sfdx-lwc-jest coverage paths; do not replace them with a plain `**/*.js` glob, which matches nothing under the LWC resolver and silently reports 0%.
- Shared wire and Apex mocks live in `force-app/test/jest-mocks/`, plus repo stubs for base components sfdx-lwc-jest does not ship (`lightning-illustration`, `lightning-empty-state`, and the `lightning-emp-api` component half of `lightning/empApi`).
- Wire tests use the current API: `createApexTestWireAdapter` / `createLdsTestWireAdapter` / `createTestWireAdapter` with `jest.mock` module factories. The old `register*` helpers are deprecated and intentionally unused. `lightning/uiRecordApi` needs no registration at all: the default stub already exports `getRecord` as a test adapter, so call `getRecord.emit(...)` directly.
- `utam/` specs are excluded from Jest (`testPathIgnorePatterns`) and run only via WebdriverIO.

## Apex tests

- Every service class has a `*Test` class. All Apex uses `with sharing` plus `WITH USER_MODE`; tests assert sharing behavior where it matters (portal, consent).
- Run in your scratch org: `sf apex run test --wait 10 --result-format human --code-coverage`.

## UTAM (UI journeys, opt-in lane)

- Page objects live in `utam/` (`quoteWizard.utam.json`, `approvalInbox.utam.json`); the journey spec is `utam/quoteToCash.test.js` with config in `utam/wdio.conf.js`.
- The WebdriverIO runner is intentionally not in `package.json` (it would triple install size for a lane most learners run rarely). Install it when you want the lane:
  `npm i -D @wdio/cli @wdio/local-runner @wdio/jasmine-framework @wdio/chromedriver-service`
- Run with an authenticated target org: `TARGET_ORG_URL=https://<org> npm run test:ui`. Without `TARGET_ORG_URL` the journey reports pending (skipped), never red.
- Keep journeys under 20. Prefer `data-*` and `aria-*` locators over CSS or XPath; add the `data-*` hooks to the component before writing the page object.

## CI

`.github/workflows/ci.yml` runs Prettier, ESLint (with LWC rules), and Jest on every push. The scratch deploy lane runs only when `DEVHUB_SFDX_AUTH_URL` is configured as a repo secret.
