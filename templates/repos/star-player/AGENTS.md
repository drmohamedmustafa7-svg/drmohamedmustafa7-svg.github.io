# AGENTS.md — Star Player (`star-player`)

Place this file at the root of the **Star Player** application repository.

## Official Product Identity
- **Product Name:** Star Player
- **Permanent Product ID:** `star-player`
- **Central Website Repo:** `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`
- **Website Page:** `https://drmohamedmustafa7-svg.github.io/star-player.html` (legacy redirect: `star-studio.html`)
- **Supported Platforms & Editions:**
  - `windows`: `windows-setup`, `windows-portable`
  - `android`: `android-arm64`, `android-universal`

## Read Central Ecosystem Rules First
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/star-player/product.json`
- `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/star-player/releases.json`

## Owned Website Files (Strict Isolation)
- `star-player.html` (and preserve redirect `star-studio.html`)
- `pages/star-player/page.css`, `pages/star-player/page.js`
- `products/star-player/product.json`, `products/star-player/releases.json`
- Legacy auto-updater manifests: `updates/star-player-pc.json`, `updates/star-studio-android.json`

Never modify `space-browser`, `magic-download-manager`, `pdf-planet`, `index.html`, or `home/*`.

## Release Reminder
- Include **all 4** packages when publishing a unified release (do NOT omit `STAR_Player_*_Portable.zip`).
- Run `node scripts/publish-release.mjs --product star-player --payload <file.json>` (or dispatch `event_type: "product-release"` with `product_id: "star-player"`).
- Validate with `node scripts/validate-all.mjs && node scripts/validate-releases.mjs --product star-player --check-urls`.
