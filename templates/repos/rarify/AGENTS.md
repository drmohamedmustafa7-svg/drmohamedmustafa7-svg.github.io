# AGENTS.md — Rarify (`rarify`)

Place this file at the root of the **Rarify** application repository.

## Official Product Identity
- **Product Name:** Rarify
- **Permanent Product ID:** `rarify`
- **Source Repository (Private):** `drmohamedmustafa7-svg/rarify`
- **Central Website Repo:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Website Page:** `https://drmohamedmustafa7-svg.github.io/rarify.html`
- **Supported Platforms & Editions:**
  - `windows`: `windows-setup`, `windows-portable`
  - `android`: `android-arm64`

## Read Central Ecosystem Rules First
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/rarify/product.json`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/rarify/releases.json`

## Owned Website Files (Strict Isolation)
- `rarify.html`
- `pages/rarify/page.css`, `pages/rarify/page.js`
- `products/rarify/product.json`, `products/rarify/releases.json`
- Brand assets: `assets/rarify-logo.png`, `assets/screens/rarify-*.png`

Never modify unrelated product directories, `index.html`, `home/*`, or `shared/*`.

## Release Reminder
- RAR/RAR5 support is strictly **read, list, test, preview, and extract only** (never create/modify RAR; keep `LICENSE-UNRAR.txt` bundled).
- Run `node scripts/publish-release.mjs --product rarify --payload <file.json>` (or dispatch `event_type: "product-release"` with `product_id: "rarify"`).
- Validate with `node scripts/validate-all.mjs && node scripts/validate-releases.mjs --product rarify --check-urls`.
