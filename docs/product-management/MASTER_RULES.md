# MASTER RULES — DMM Software Ecosystem

These rules are **mandatory** for every human developer and AI coding agent working on any application or website page inside the DMM Software Ecosystem (`drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`).

---

## Mandatory Rules

1. **Identify the target product first.** Always confirm the exact permanent `id` from `docs/product-management/PRODUCT_REGISTRY.json`:
   - `star-player` — Star Player
   - `space-browser` — Space Browser
   - `magic-download-manager` — Magic Download Manager
   - `pdf-planet` — PDF Planet
2. **Read these central instructions** (`MASTER_RULES.md`, `DEVELOPER_WORKFLOW.md`, `RELEASE_MANAGEMENT.md`) before touching any file.
3. **Read the target product's configuration** (`products/<id>/product.json` and `products/<id>/releases.json`).
4. **Modify only the intended product.** Never edit another product's HTML, CSS, JS, `product.json`, `releases.json`, or legacy `updates/*.json` manifest.
5. **Preserve unrelated product data.** Full-file overwrites of shared files for single-product changes are strictly forbidden.
6. **Preserve existing download URLs.** Never delete, break, redirect, or overwrite verified release asset URLs or archived release history.
7. **Do not invent product information.** Never fabricate version numbers, release dates, file sizes, SHA-256 checksums, feature claims, screenshots, or download URLs. Use `null` for unavailable checksums and document missing assets honestly.
8. **Do not hardcode product counts.** Never write "4 Programs", "أربعة برامج", "5 Apps", etc. Use permanent headings such as "Explore Our Software" / "استكشف برامجنا".
9. **Do not hardcode edition counts.** Always render editions dynamically from `product.json` and `releases.json`.
10. **Do not force identical product designs.** Every product owns an independent visual identity and layout in `pages/<id>/`.
11. **Preserve independent release histories.** Archive superseded releases instead of deleting them; support different versions per platform or edition (e.g., Windows `v3.0.0` alongside Android `v2.8.1`).
12. **Use safe update procedures.** Publish releases via `scripts/publish-release.mjs` (per-product lockfile + atomic temp-and-rename write) or the `publish-product-release.yml` workflow.
13. **Validate all modifications.** Run `node scripts/validate-all.mjs` (and `node scripts/validate-releases.mjs --check-urls` when changing download links) before committing or declaring completion.
14. **Report all modified files** clearly in your completion summary.
15. **Report any effect on shared components** (`shared/*`, `home/*`, `schemas/*`, `docs/*`, `scripts/*`, `.github/*`) whenever shared infrastructure changes.

---

## Strict Change-Isolation Ownership Matrix

| Product ID | Canonical Page | Legacy Redirect | Owned Page Module | Owned Data | Owned Legacy Manifests |
|------------|----------------|-----------------|-------------------|------------|------------------------|
| `pdf-planet` | `pdf-planet.html` | — | `pages/pdf-planet/` | `products/pdf-planet/` | `updates/pdf-planet.json` |
| `space-browser` | `space-browser.html` | — | `pages/space-browser/` | `products/space-browser/` | `updates/space-browser.json`, `updates/space-browser-beta.json` |
| `star-player` | `star-player.html` | `star-studio.html` | `pages/star-player/` | `products/star-player/` | `updates/star-player-pc.json`, `updates/star-studio-android.json` |
| `magic-download-manager` | `magic-download-manager.html` | `mdm.html` | `pages/magic-download-manager/` | `products/magic-download-manager/` | `updates/mdm.json` |

### Shared Infrastructure Boundaries (Edit Only for Ecosystem-Wide Needs)
- `docs/product-management/PRODUCT_REGISTRY.json` — Product registrations only (no release versions or changelogs).
- `shared/tokens.css`, `shared/shell.js`, `shared/data-loader.js` — Base reset, dynamic nav from registry, footer, AR/EN language toggle, clipboard copy, toast, lightbox, data fetching.
- `home/home.css`, `home/home.js`, `index.html` — Dynamic homepage reading from `PRODUCT_REGISTRY.json` (never edited for individual product releases).
- `schemas/*.schema.json` — Authoritative JSON Schema Draft 2020-12 definitions.
- `scripts/*.mjs` — Validation, atomic release publishing, legacy sync, and automated tests.

---

## Non-Negotiable Safety Rules

- Never expose, print, or commit GitHub tokens, passwords, or secrets.
- Never swap a Windows package onto an Android button or a Pro/Full package onto a Lite/Standard card.
- Never replace real app logos or screenshots with unrelated stock images.
- Never link an unverified `HTTP 404` download asset.
- Never claim an application repository is integrated until its `AGENTS.md` is actually committed and verified inside that repository.
- Never claim tests passed unless actually executed.
