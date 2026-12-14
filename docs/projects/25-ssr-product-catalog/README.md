# 25. SSR-Ready Product Catalog (LWR)

Level: Advanced. Time: 4h. API v67. Branch: `project/25-ssr-product-catalog`.
Prereq: project 16 (Experience Cloud).

Business scenario I3/A3: a public, indexable product catalog on Experience
Cloud.
Persona: customer (guest) + SEO.

## What you build

`ssrProductCatalog` on cacheable `CatalogService`: a light-DOM catalog that
renders on the server and hydrates on the client. No `window`/`document` at
render time, no `renderedCallback` server logic, pure render functions, and
the `lightning__ServerRenderable` gate on the page. Guest-safe reads only.

## Concepts

| Concept               | Where you meet it                              |
| --------------------- | ---------------------------------------------- |
| Light DOM             | SSR-compatible rendering (no synthetic shadow) |
| Guarded browser APIs  | `typeof window` checks around client-only code |
| `hydrateComponent`    | Client takeover of server HTML                 |
| Islands SSR           | Per-page `ServerRenderable` gating on LWR      |
| No-hydration-mismatch | Server HTML must equal first client render     |

## Setup

Deploy the bundle plus `CatalogService.cls`; expose on a public Experience
site page carrying the `ServerRenderable` capability. (Experience Delivery
is discontinued; this project uses standard LWR islands SSR only.)

## Tasks

- [ ] Render the catalog from server HTML with no mismatch errors.
- [ ] Hydrate filters client-side after load.
- [ ] Guard every browser API behind environment checks.
- [ ] Pass a Lighthouse SEO check on the page.

## Acceptance

- SSR HTML matches CSR (no hydration mismatch); SEO passes.
- Jest covers render plus the guarded browser paths.

## Stretch goals

- Add SSR + CSR dual-mode tests via `lwc-test`.
- Add structured-data markup for products.

## Demo

Record SSR load plus hydration as
`images/demo/level-3-ssr-product-catalog.gif` (placeholder until then).
