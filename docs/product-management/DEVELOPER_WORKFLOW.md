# Standard Product Development Workflow

Every human developer and AI coding agent MUST follow this repeatable 13-step workflow when modifying or releasing any product in the DMM Software Ecosystem.

- **STEP 1 — Identify the target product.** Confirm the official `id` (`star-player`, `space-browser`, `magic-download-manager`, `pdf-planet`, or future registered ID).
- **STEP 2 — Read the product's `AGENTS.md`.** Open the entry-point file in the application repository (or its template in `templates/repos/<id>/AGENTS.md`).
- **STEP 3 — Read central `MASTER_RULES.md`.** Fetch or open `docs/product-management/MASTER_RULES.md` from `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`.
- **STEP 4 — Locate the corresponding registry entry.** Inspect `docs/product-management/PRODUCT_REGISTRY.json` to confirm canonical routes, owned directories, and legacy manifest paths.
- **STEP 5 — Read the product configuration.** Read `products/<id>/product.json` and note `platforms`, `editions`, `assets`, `design`, and `legacyUpdateManifests`.
- **STEP 6 — Inspect current versions and editions.** Read `products/<id>/releases.json` (`latestByEdition` and active `releases[]`) and verify which editions exist on each platform.
- **STEP 7 — Implement the requested application changes.** Change only the target application repo or the target product's isolated website module (`pages/<id>/`, `<product>.html`, `products/<id>/`).
- **STEP 8 — Prepare the corresponding website data update if required.** Create a release JSON payload or update `product.json` ONLY for the target product. Preserve archived history and never invent missing checksums or URLs.
- **STEP 9 — Validate all modified data.** Run:
  ```bash
  node scripts/validate-products.mjs --product <id>
  node scripts/validate-releases.mjs --product <id> --check-urls
  node scripts/validate-all.mjs
  ```
- **STEP 10 — Publish using the approved release mechanism.** Use `node scripts/publish-release.mjs --product <id> --payload <file>` or trigger `.github/workflows/publish-product-release.yml` via `repository_dispatch` / `workflow_dispatch`.
- **STEP 11 — Verify the product page.** Confirm every edition renders with its exact version, file size, release date, changelog, checksum (or honest unavailable notice), and working download URL on both desktop and mobile viewports.
- **STEP 12 — Verify that other products remain unaffected.** Inspect `git diff --name-only` to ensure no unrelated product files were modified, and confirm `index.html` dynamically reflects the ecosystem.
- **STEP 13 — Generate a completion report.** List modified files, verified download URLs, validation/test results, any shared component impact, and any remaining follow-up work.
