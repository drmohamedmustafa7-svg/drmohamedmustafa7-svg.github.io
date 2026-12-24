# DMM Software Ecosystem Platform

Official showcase, download portal, and **central product management repository** for the DMM Software Ecosystem:

- **Live Website:** https://drmohamedmustafa7-svg.github.io/
- **Central Product Registry:** [`docs/product-management/PRODUCT_REGISTRY.json`](./docs/product-management/PRODUCT_REGISTRY.json)
- **Master Developer Rules:** [`docs/product-management/MASTER_RULES.md`](./docs/product-management/MASTER_RULES.md)
- **Developer Workflow:** [`docs/product-management/DEVELOPER_WORKFLOW.md`](./docs/product-management/DEVELOPER_WORKFLOW.md)
- **Audit Report:** [`docs/product-management/AUDIT_REPORT.md`](./docs/product-management/AUDIT_REPORT.md)

## Quick Commands

```bash
# Validate registry, all products, releases, isolation rules, and hardcoded counts
node scripts/validate-all.mjs

# Validate download URLs live (HTTP 200/302 check)
node scripts/validate-releases.mjs --check-urls

# Publish a new release for a single product atomically
node scripts/publish-release.mjs --product <product-id> --payload <release.json>

# Run automated ecosystem & concurrency test suite
node scripts/test-ecosystem.mjs
```

## Directory Structure

- `docs/product-management/` — Central governance rules, registry, audit report, release/deployment/integration guides.
- `schemas/` — JSON Schema Draft 2020-12 definitions (`registry`, `product`, `release`).
- `products/<id>/` — Independent per-product configuration (`product.json`) and release ledger (`releases.json`).
- `pages/<id>/` — Independent per-product CSS & JS modules.
- `shared/` — Minimal global shell (`tokens.css`, `shell.js`, `data-loader.js`).
- `home/` — Dynamic homepage module reading `PRODUCT_REGISTRY.json`.
- `templates/` — Reusable `AGENTS.md`, onboarding template, and pre-filled per-repo `AGENTS.md` files.
- `scripts/` — Zero-dependency Node.js 22 validation, atomic release publishing, legacy sync, and test scripts.
- `updates/` — Legacy auto-updater JSON manifests preserved for backward compatibility with deployed apps.
