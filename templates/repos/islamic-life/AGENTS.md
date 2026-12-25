# AGENTS.md — Islamic Life (`islamic-life`)

## Product Identity
- **Official Product Name:** Islamic Life (حياة المسلم)
- **Permanent Product ID:** `islamic-life`
- **Central Website Repository:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Dedicated Website Page:** `https://drmohamedmustafa7-svg.github.io/islamic-life.html`

## Mandatory Startup Procedure
Before modifying metadata or publishing a release, read the central rules:
1. `docs/product-management/MASTER_RULES.md`
2. `docs/product-management/DEVELOPER_WORKFLOW.md`
3. `docs/product-management/RELEASE_MANAGEMENT.md`
4. `docs/product-management/PRODUCT_REGISTRY.json`
5. `products/islamic-life/product.json`
6. `products/islamic-life/releases.json`

## Strict Isolation Rules
- Modify **ONLY** `islamic-life` owned files inside the central portal repo:
  - `products/islamic-life/product.json`
  - `products/islamic-life/releases.json`
  - `pages/islamic-life/page.css`, `pages/islamic-life/page.js`
  - `islamic-life.html`
  - `assets/islamic-life-logo.png`
  - `updates/islamic-life.json`
- **NEVER** edit `index.html`, `home/*`, or any unrelated product's files during an `islamic-life` release.
- **NEVER** hardcode product or edition counts, fabricate checksums, or overwrite `updates/islamic-life.json` before release URLs return `HTTP 200/302`.
- Keep Windows platform unlisted until Visual Studio 2022 C++ Build Tools is installed and a real Windows release is built.

## Validation Commands
```bash
node scripts/validate-all.mjs
node scripts/validate-releases.mjs --product islamic-life --check-urls
```
