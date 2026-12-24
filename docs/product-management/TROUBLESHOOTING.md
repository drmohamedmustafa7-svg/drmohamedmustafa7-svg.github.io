# Troubleshooting Guide

## 1. Validation Fails: `Missing local asset`
Check that every `logo`, `favicon`, `heroImage`, and `screenshots[].src` path in `products/<id>/product.json` starts with `./assets/` and matches the exact case-sensitive filename on disk.

## 2. Release Validation Fails with `HTTP 404` on `--check-urls`
An asset URL in `releases.json` was never uploaded or has a filename mismatch on GitHub Releases (e.g., `Space_Browser_v3.0.0_Android.apk`). Do NOT point `current` editions at 404 URLs. Either upload the missing asset to the matching GitHub Release tag or revert that edition's `latestByEdition` pointer to the latest verified release.

## 3. Lockfile Timeout in `publish-release.mjs`
If a previous process crashed mid-write and left `products/<id>/.release.lock`, `publish-release.mjs` automatically recovers locks older than 30 seconds. To clear immediately after confirming no process is running, remove `products/<id>/.release.lock` and re-run.

## 4. Two Releases Fired Simultaneously on GitHub Actions
`.github/workflows/publish-product-release.yml` uses `concurrency: { group: ecosystem-release-writer, cancel-in-progress: false }` so the second run queues behind the first instead of colliding or cancelling. Check the Actions tab to confirm both queued runs finished green.

## 5. GitHub Pages Still Shows Old Version After Push
1. Check `gh run list` to verify `pages-build-deployment` succeeded after the commit.
2. Hard-refresh your browser (`Ctrl+Shift+R`) — although JSON fetches use `?v=<timestamp>` and `cache: "no-store"`, browsers may cache HTML/CSS briefly on GitHub Pages CDN.

## 6. Legacy App Auto-Updater Not Seeing a New Version
By design, `scripts/publish-release.mjs` updates `products/<id>/releases.json` without overwriting `updates/*.json` unless `--sync-legacy` is passed. Only run `node scripts/sync-legacy-updates.mjs --product <id>` once EVERY asset referenced by that legacy manifest (including all platforms) is uploaded and verified live.

## 7. `HTTP 403 Resource not accessible by integration` on Private App Repos
Remote agents using the Antigravity for GitHub App can only access repos granted to the installation and attached to the project. Visit `https://github.com/apps/antigravity-for-github/installations/new` to grant access, or install `templates/repos/<id>/AGENTS.md` directly from your local PC.
