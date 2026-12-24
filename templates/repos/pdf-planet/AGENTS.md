# AGENTS.md — PDF Planet (`pdf-planet`)

Place this file at the root of the **PDF Planet** application repository.

## Official Product Identity
- **Product Name:** PDF Planet
- **Permanent Product ID:** `pdf-planet`
- **Central Website Repo:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Website Page:** `https://drmohamedmustafa7-svg.github.io/pdf-planet.html`
- **Supported Platforms & Editions:**
  - `windows`: `windows-setup`, `windows-portable`
  - `android`: `android-apk`

## Read Central Ecosystem Rules First
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/pdf-planet/product.json`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/pdf-planet/releases.json`

## Owned Website Files (Strict Isolation)
- `pdf-planet.html`
- `pages/pdf-planet/page.css`, `pages/pdf-planet/page.js`
- `products/pdf-planet/product.json`, `products/pdf-planet/releases.json`
- Legacy auto-updater manifest: `updates/pdf-planet.json`

Never modify `star-player`, `space-browser`, `magic-download-manager`, `index.html`, or `home/*`.

## Release Reminder
- When uploading real Windows/Android UI screenshots to `assets/screens/`, register them in `products/pdf-planet/product.json` (`assets.screenshots`) and remove `assets.missingAssetsNote`.
- Always preserve the 100% offline / ZERO INTERNET Android guarantee accurately in changelogs.
- Run `node scripts/publish-release.mjs --product pdf-planet --payload <file.json>` (or dispatch `event_type: "product-release"` with `product_id: "pdf-planet"`).
- Validate with `node scripts/validate-all.mjs && node scripts/validate-releases.mjs --product pdf-planet --check-urls`.
