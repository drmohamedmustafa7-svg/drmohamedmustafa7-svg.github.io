# AGENTS.md — DMM Software Ecosystem Entry Point (Reusable Template)

Copy this file to the root of any application repository in the DMM Software Ecosystem and replace the `<PLACEHOLDERS>`.

## Product Identity
- **Official Product Name:** `<PRODUCT_NAME>`
- **Permanent Product ID:** `<PRODUCT_ID>`
- **Central Website Repository:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Dedicated Website Page:** `https://drmohamedmustafa7-svg.github.io/<ROUTE>`

## Mandatory Startup Procedure (For Every AI Agent & Human Developer)
Before modifying code or publishing a release, read the authoritative central rules (publicly readable over HTTPS — no token required for reading):

1. `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
2. `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
3. `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
4. `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/PRODUCT_REGISTRY.json`
5. `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/<PRODUCT_ID>/product.json`
6. `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/<PRODUCT_ID>/releases.json`

*(If working offline, read the same paths from a sibling local clone of `drmohamedmustafa7-svg.github.io`.)*

## Strict Isolation Rules
- Modify **ONLY** `<PRODUCT_ID>` files inside the central website repository:
  - `products/<PRODUCT_ID>/product.json`
  - `products/<PRODUCT_ID>/releases.json`
  - `pages/<PRODUCT_ID>/page.css`, `pages/<PRODUCT_ID>/page.js`
  - `<ROUTE>`
  - Owned legacy manifests: `<LEGACY_MANIFESTS>`
- **NEVER** edit `index.html`, `home/*`, or any other product's files during a `<PRODUCT_ID>` release.
- **NEVER** hardcode product counts or edition counts.
- **NEVER** fabricate checksums, file sizes, release dates, or download URLs (`sha256: null` if unpublished).
- **NEVER** overwrite `updates/*.json` until every referenced asset returns `HTTP 200/302`.

## Publishing a New Release
1. Upload binaries to a GitHub Release on `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`.
2. Verify each asset URL returns `HTTP 302` / `200` and compute exact SHA-256 + byte size.
3. Submit a `repository_dispatch` event (`event_type: "product-release"`) OR run `node scripts/publish-release.mjs --product <PRODUCT_ID> --payload <file.json>`.
4. Run `node scripts/validate-all.mjs` and `node scripts/validate-releases.mjs --product <PRODUCT_ID> --check-urls`.
5. Report all modified files, verified URLs, validation output, and any impact on shared components.
