# AGENTS.md — Space Browser (`space-browser`)

Place this file at the root of the **Space Browser** application repository.

## Official Product Identity
- **Product Name:** Space Browser
- **Permanent Product ID:** `space-browser`
- **Central Website Repo:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Website Page:** `https://drmohamedmustafa7-svg.github.io/space-browser.html`
- **Supported Platforms & Editions:**
  - `windows`: `windows-setup`, `windows-portable`
  - `android`: `android-arm64`, `android-universal`

## Read Central Ecosystem Rules First
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/space-browser/product.json`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/space-browser/releases.json`

## Owned Website Files (Strict Isolation)
- `space-browser.html`
- `pages/space-browser/page.css`, `pages/space-browser/page.js`
- `products/space-browser/product.json`, `products/space-browser/releases.json`
- Legacy auto-updater manifests: `updates/space-browser.json`, `updates/space-browser-beta.json`

Never modify `star-player`, `magic-download-manager`, `pdf-planet`, `index.html`, or `home/*`.

## Release Reminder (CRITICAL)
- Windows and Android versions can differ (e.g., Windows `v3.0.0` while Android stays at verified `v2.8.1`).
- **NEVER** publish an edition record or update `updates/space-browser.json` until EVERY referenced APK/EXE/ZIP asset is actually uploaded and verified via `HTTP 200/302`.
- Run `node scripts/publish-release.mjs --product space-browser --payload <file.json>` (or dispatch `event_type: "product-release"` with `product_id: "space-browser"`).
- Validate with `node scripts/validate-all.mjs && node scripts/validate-releases.mjs --product space-browser --check-urls`.
