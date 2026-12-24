# AGENTS.md — DMM Software Ecosystem Central Repository

This file is the automatic entry point for any AI coding agent or human developer opening `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`.

## 1. Repository Identity
- **Role:** Official showcase, download portal, and **central product-management repository** for the DMM Software Ecosystem.
- **Repository:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Live Website:** https://drmohamedmustafa7-svg.github.io/

## 2. Mandatory Startup Reads
Before modifying any file, read these authoritative documents in order:

1. [`docs/product-management/MASTER_RULES.md`](./docs/product-management/MASTER_RULES.md)
2. [`docs/product-management/PRODUCT_REGISTRY.json`](./docs/product-management/PRODUCT_REGISTRY.json)
3. [`docs/product-management/DEVELOPER_WORKFLOW.md`](./docs/product-management/DEVELOPER_WORKFLOW.md)
4. [`docs/product-management/RELEASE_MANAGEMENT.md`](./docs/product-management/RELEASE_MANAGEMENT.md)
5. Target product's configuration and release ledger:
   - `products/<product-id>/product.json`
   - `products/<product-id>/releases.json`

## 3. Strict Per-Product Change-Isolation Ownership Table

Confirm the exact permanent `<product-id>` before editing anything, and touch **only** the files owned by that product:

| Product ID | Canonical Page | Legacy Redirect | Owned Page Module | Owned Data | Owned Legacy Manifests |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `pdf-planet` | `pdf-planet.html` | — | `pages/pdf-planet/` | `products/pdf-planet/` | `updates/pdf-planet.json` |
| `space-browser` | `space-browser.html` | — | `pages/space-browser/` | `products/space-browser/` | `updates/space-browser.json`, `updates/space-browser-beta.json` |
| `star-player` | `star-player.html` | `star-studio.html` | `pages/star-player/` | `products/star-player/` | `updates/star-player-pc.json`, `updates/star-studio-android.json` |
| `magic-download-manager` | `magic-download-manager.html` | `mdm.html` | `pages/magic-download-manager/` | `products/magic-download-manager/` | `updates/mdm.json` |

## 4. Non-Negotiable Rules for Single-Product Updates
- **Strict isolation:** Modify **ONLY** the target product's owned files. **NEVER** edit `index.html`, `home/*`, `shared/*`, or any unrelated product's `products/<other>/`, `pages/<other>/`, HTML page, or `updates/*.json` during a single-product update. The homepage dynamically reads versions, editions, screenshots, and download URLs from `PRODUCT_REGISTRY.json` and each product's JSON files.
- **No hardcoded counts:** **NEVER** hardcode product counts or edition counts anywhere (CI validation via `validate-all.mjs` fails if detected).
- **No fabricated data:** **NEVER** invent download URLs, byte sizes, release dates, version numbers, or SHA-256 hashes. Use `null` when a checksum is unavailable, and confirm every download URL returns `HTTP 200` or `HTTP 302` before linking it or updating `updates/*.json`.
- **No fake platform assets:** **NEVER** fabricate mobile visuals or mobile editions for desktop-only applications (`magic-download-manager` is Windows-only).
- **Theme & language visual matrices:** Keep `heroImageMatrix`, `mobileHeroMatrix`, and `mobileScreenMatrix` (`dark`/`light` × `ar`/`en`) accurate inside `products/<id>/product.json`, and do not break or remove referenced assets under `assets/screens/`.
- **Backward-compatibility files:** Never delete or break `.nojekyll`, `updates/*.json`, `tools/generate_update_json.ps1`, `mdm.html`, `star-studio.html`, `RELEASE_NOTES_v7.2.md`, or `SHA256SUMS.txt`.
- **Security:** Never commit, print, or expose tokens, passwords, credentials, PATs, or signing keys (such as `.jks` files).

## 5. Safe Release & Sync Workflow
1. On a local PC, always sync first:
   ```bash
   git pull --rebase origin main
   ```
2. Publish new releases atomically using per-product locking:
   ```bash
   node scripts/publish-release.mjs --product <product-id> --payload <release.json>
   ```
   *(Or trigger `.github/workflows/publish-product-release.yml` via `repository_dispatch`.)*
3. Do **not** overwrite `updates/*.json` until every referenced binary URL returns `HTTP 200/302`.
4. Never perform full-file overwrites of shared files for single-product changes.

## 6. Mandatory Validation Before Commit & Push
Run these checks before committing or declaring work complete:

```bash
# 1. Validate registry, products, releases, isolation rules, and hardcoded counts
node scripts/validate-all.mjs

# 2. Verify live download URLs (omit --product to check all products)
node scripts/validate-releases.mjs --product <product-id> --check-urls

# 3. Run automated ecosystem and concurrency test suite
node scripts/test-ecosystem.mjs
```

In your final summary, always report all modified files, verified URLs, validation output, and any impact on shared components (`shared/*`, `home/*`, `schemas/*`, `docs/*`, `scripts/*`, `.github/*`).

## 7. Other Templates
- **Per-application repo entry points:** Copy the matching pre-filled file from `templates/repos/<product-id>/AGENTS.md` to the root of each separate application repository.
- **Onboarding a new product:** Follow `templates/NEW_PRODUCT_TEMPLATE/` and [`docs/product-management/INTEGRATION_GUIDE.md`](./docs/product-management/INTEGRATION_GUIDE.md).
