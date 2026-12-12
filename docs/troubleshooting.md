# Troubleshooting

## Scratch org

- **Expired org:** scratch orgs last up to 30 days (`--duration-days 14` in our scripts). Recreate with `npm run org:create` and push again.
- **Auth errors:** run `sf org list` to confirm your Dev Hub is connected, then `sf org login web --alias devhub --set-default-dev-hub`.
- **Deploy fails on API version:** this repo targets API 67.0 (Summer 26). Preview or older orgs may reject new modules; use a current scratch org.

## Jest

- **`Cannot find module '@salesforce/sfdx-lwc-jest'`:** run `npm install`. Requires Node 20 LTS (minimum 18.18); `nvm use` picks the pinned version.
- **`sf` installer fails or reports a bad CPU type on Mac:** you downloaded the wrong chip build. About This Mac → "Processor: Intel…" needs the Intel (x64) installer; "Chip: Apple M…" needs Apple Silicon.
- **Watchman `get-sockname` crash (sandboxed shells):** pass `--watchman=false` through, e.g. `npx sfdx-lwc-jest -- --watchman=false`. Jest falls back to crawling, which is fast enough for this repo.
- **Coverage shows 0% for all files:** the `collectCoverageFrom` override is broken. It must extend `jestConfig.collectCoverageFrom` from sfdx-lwc-jest (see `jest.config.js`), never a bare `**/*.js` glob.
- **`wdio: command not found` on `npm run test:ui`:** the UTAM lane is opt-in. Install the runner once (see `docs/testing.md`), then rerun with `TARGET_ORG_URL` set.
- **A single project test fails on clone:** check `force-app/test/jest-mocks/` exists and that you are on `main`, `develop`, or a `level/*` branch. (Planned `exercise/*` starter branches will intentionally ship red tests; they do not exist yet.)

## LWC runtime gotchas taught by this repo

- **`data:` downloads fail silently:** Lightning Web Security blocks `data:` URIs. Always download via `Blob` plus `URL.createObjectURL` (see project 9).
- **`innerHTML` blocked:** use `lwc:dom="manual"` with `textContent`, or template directives (see project 27).
- **GraphQL errors array non empty:** writes can return `{ data, errors }` with both set. Always check `errors?.length` (see project 13).
- **SSR hydration mismatch:** guard `window`/`document`, keep render pure, and use light DOM components (see project 25).

## Still stuck

Open an issue with the project number, branch, full error text, and `sf --version` plus `node --version`.
