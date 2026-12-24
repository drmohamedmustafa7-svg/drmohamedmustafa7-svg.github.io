# Onboarding a New Product (5th+ Application)

Adding a new application to the DMM Software Ecosystem requires **zero edits** to `index.html`, `home/*`, or any existing product.

## Exact 12-Step Procedure

1. **Choose a permanent kebab-case `productId`** (e.g., `zip-planet`). Once registered, never rename it.
2. **Create its data directory:** Copy `templates/NEW_PRODUCT_TEMPLATE/product.json` and `releases.json` into `products/<productId>/`.
3. **Add real brand assets:** Place logo/favicon under `assets/<productId>-logo.png` and real UI screenshots (if available) under `assets/screens/`. Never use stock placeholders.
4. **Configure metadata, platforms, editions & visual identity** inside `products/<productId>/product.json`. Pick a distinct theme palette and layout style suited to the new app.
5. **Populate initial verified release(s)** inside `products/<productId>/releases.json`. Use `null` for `sha256` if unavailable; verify every `downloadUrl` returns `HTTP 200/302`.
6. **Create its independent page module:** Copy `templates/NEW_PRODUCT_TEMPLATE/page.css` and `page.js` into `pages/<productId>/`, and copy `page.html` to `./<productId>.html`. Customize the layout freely — it does not need to resemble any other product page.
7. **Register the product** by appending one entry to `docs/product-management/PRODUCT_REGISTRY.json` (with `status: "active"` or `"beta"`, unique `order`, exact paths).
8. **Update `templates/repos/<productId>/AGENTS.md`** by copying `templates/AGENTS.md` and filling in the new product's ID, platforms, editions, and release trigger details.
9. **Validate locally:**
   ```bash
   node scripts/validate-all.mjs
   node scripts/validate-releases.mjs --product <productId> --check-urls
   ```
10. **Test visually on Desktop & Mobile** (`390px` and `1440px`), confirm AR (`rtl`) ↔ EN (`ltr`) toggle works, and verify the new product appears automatically on `index.html` and in the shared nav bar.
11. **Integrate the new app repository** by placing its `AGENTS.md` at its root (`INTEGRATION_GUIDE.md`).
12. **Commit & push to `main`** (all existing products remain untouched; GitHub Pages publishes the updated directory automatically).

When a product is retired, set its `status` in `PRODUCT_REGISTRY.json` to `"archived"` or `"deprecated"` — it automatically disappears from the active homepage showcase while preserving its historical route and release data.
