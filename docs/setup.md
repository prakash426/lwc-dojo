# Setup

Prerequisites: Node 20 LTS recommended (minimum 18.18; the `.nvmrc` pins 20, matching CI), Salesforce CLI (`sf`), a Dev Hub org, and VS Code with the Salesforce Extension Pack recommended.

> Mac architecture: download the `sf` installer that matches your chip. Apple menu → About This Mac: "Chip: Apple M…" takes the Apple Silicon build, "Processor: Intel…" takes the Intel (x64) build. The wrong build fails to install or run. Node via `nvm`/`fnm` (or the nodejs.org pkg) picks your architecture automatically; after cloning, run `nvm use` to land on the pinned version.

## One time setup

```bash
git clone https://github.com/prakash426/lwc-dojo.git
cd lwc-dojo
nvm use # optional but recommended; installs Node 20 per .nvmrc
npm install
sf org login web --alias devhub --set-default-dev-hub
```

## Scratch org quickstart (recommended path)

```bash
npm run org:create   # creates the lwc-dojo scratch org (14 days)
npm run org:push     # deploys force-app
npm run org:open     # opens the org in your browser
```

Prefer explicit commands? These are equivalent:

```bash
sf org create scratch --definition-file config/project-scratch-def.json --alias lwc-dojo --duration-days 14 --set-default
sf project deploy start --source-dir force-app
sf org open
```

## Verify your install

```bash
npm run prettier:verify
npm run lint
npm run test:unit
```

All three must pass on a fresh clone. If `test:unit` reports missing modules, rerun `npm install` and check `node --version` is 20.x (minimum 18.18).

## Tear down

```bash
npm run org:teardown
```

## Troubleshooting installs

See `docs/troubleshooting.md` for auth errors, expired scratch orgs, and Jest setup issues.
