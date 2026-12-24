# AGENTS.md — Magic Download Manager (`magic-download-manager`)

Place this file at the root of the **Magic Download Manager** (`drmohamedmustafa7-svg/adm`) application repository.

## Official Product Identity
- **Product Name:** Magic Download Manager
- **Permanent Product ID:** `magic-download-manager`
- **Central Website Repo:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Website Page:** `https://drmohamedmustafa7-svg.github.io/magic-download-manager.html` (legacy redirect: `mdm.html`)
- **Supported Platforms & Editions:**
  - `windows`: `windows-full-setup`, `windows-lite-setup`, `windows-portable`

## Read Central Ecosystem Rules First
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/magic-download-manager/product.json`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/magic-download-manager/releases.json`

## Owned Website Files (Strict Isolation)
- `magic-download-manager.html` (and preserve redirect `mdm.html`)
- `pages/magic-download-manager/page.css`, `pages/magic-download-manager/page.js`
- `products/magic-download-manager/product.json`, `products/magic-download-manager/releases.json`
- Legacy auto-updater manifest: `updates/mdm.json`

Never modify `star-player`, `space-browser`, `pdf-planet`, `index.html`, or `home/*`.

## Release Reminder
- Keep all **3** Windows editions separate (`windows-full-setup`, `windows-lite-setup`, `windows-portable`) — never collapse them into a single card.
- Publish SHA-256 checksums for Lite and Portable builds too (`sha256: null` until computed from the actual uploaded binary).
- Run `node scripts/publish-release.mjs --product magic-download-manager --payload <file.json>` (or dispatch `event_type: "product-release"` with `product_id: "magic-download-manager"`).
- Validate with `node scripts/validate-all.mjs && node scripts/validate-releases.mjs --product magic-download-manager --check-urls`.
