# Product Integration Checklist

Use this checklist when integrating any new or existing application repository with the central DMM Software Ecosystem portal.

- [ ] Permanent kebab-case `productId` confirmed in `PRODUCT_REGISTRY.json`.
- [ ] Pre-filled `AGENTS.md` placed at the root of the application repository.
- [ ] All supported platforms documented accurately in `products/<id>/product.json`.
- [ ] Every edition (Setup, Portable, Lite, Standard, Pro, ARM64, Universal, etc.) registered individually.
- [ ] Verified HTTPS download URLs recorded in `products/<id>/releases.json`.
- [ ] Missing SHA-256 hashes recorded as `null` (never guessed).
- [ ] Real app logo and real screenshots (or explicit `missingAssetsNote`) configured.
- [ ] Dedicated page (`<id>.html`) and isolated module (`pages/<id>/page.css`, `page.js`) validated.
- [ ] `node scripts/validate-all.mjs` exits `0`.
- [ ] `node scripts/validate-releases.mjs --product <id> --check-urls` exits `0`.
- [ ] `repository.integrationStatus` updated to `"connected"` ONLY after committing and verifying `AGENTS.md` inside the app repository.
