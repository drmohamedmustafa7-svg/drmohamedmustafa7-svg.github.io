# Release Management Guide

Every product in the DMM Software Ecosystem owns an **independent release lifecycle** stored exclusively in `products/<product-id>/releases.json`.

## Principles

1. **Edition-Level Independence:** Versions are tracked per `(platform, edition)` pair. One product can legitimately run Windows `v3.0.0` while Android stays on `v2.8.1` (as Space Browser currently does while v3.0.0 APKs are pending upload).
2. **Immutable History:** When a new release becomes `current` for an edition, the previous `current` record for that exact edition is transitioned to `status: "archived"` and `isLatestForEdition: false` — never deleted.
3. **Zero Fabrication:** `sha256` must be a 64-character lowercase hexadecimal digest matching the uploaded asset, or `null` if unavailable. `downloadUrl` must be a live `https://github.com/...` URL.
4. **Homepage Independence:** Publishing a release NEVER modifies `index.html`, `home/*`, `PRODUCT_REGISTRY.json`, or any other product's files.
5. **Legacy Auto-Updater Protection:** Existing deployed apps poll `./updates/*.json`. Those files are **not** overwritten automatically unless `--sync-legacy` is explicitly passed after verifying all referenced URLs return `HTTP 200/302`.

---

## Publishing a New Release Locally (Atomic & Lock-Protected)

Create a JSON payload containing one release object (or an array of release objects for the SAME product):

```json
{
  "releaseId": "pdf-planet-1.2.0-windows-setup",
  "productId": "pdf-planet",
  "tag": "pdf-planet-v1.2",
  "platform": "windows",
  "edition": "windows-setup",
  "version": "1.2.0",
  "releaseDate": "2027-01-15",
  "fileName": "PDF_Planet_v1.2_Setup.exe",
  "fileSizeBytes": 36000000,
  "fileSizeLabel": "34.33 MB",
  "downloadUrl": "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/pdf-planet-v1.2/PDF_Planet_v1.2_Setup.exe",
  "sha256": null,
  "changelog": {
    "ar": "وصف التحديث بالعربية...",
    "en": "English release summary..."
  },
  "channel": "stable"
}
```

Run:

```bash
node scripts/publish-release.mjs --product pdf-planet --payload ./release-payload.json
node scripts/validate-all.mjs
node scripts/validate-releases.mjs --product pdf-planet --check-urls
```

How `publish-release.mjs` guarantees safety:
- Acquires `products/<id>/.release.lock` (`O_EXCL` atomic creation with retry backoff & stale-lock detection).
- Validates the payload strictly against `products/<id>/product.json` (must match a registered `platform` and `edition`) and `schemas/release.schema.json`.
- Archives only the superseded release of the matching `edition`.
- Writes to a temp file in the same directory and replaces `releases.json` atomically via `fs.renameSync`.
- Always removes the lockfile in a `finally` block.

---

## Publishing via GitHub Actions (Recommended for CI & Concurrent Releases)

Trigger `.github/workflows/publish-product-release.yml` via:
- **Manual:** GitHub → Actions → *Publish Product Release* → `workflow_dispatch`.
- **Automated from an app repo:** GitHub `repository_dispatch` event with `event_type: "product-release"` and `client_payload`:
  ```json
  {
    "product_id": "star-player",
    "sync_legacy": false,
    "release": { "...release object..." }
  }
  ```

### Concurrency Protection

The workflow sets:
```yaml
concurrency:
  group: ecosystem-release-writer
  cancel-in-progress: false
```
If Star Player and PDF Planet trigger releases at the exact same second:
- Both jobs run sequentially in the queue without cancelling either run.
- Each job modifies **only** its own `products/<product-id>/releases.json`.
- Before pushing, the job executes up to 5 `git pull --rebase origin main` retry attempts in case an external commit arrived simultaneously.

---

## Syncing Legacy `updates/*.json` Manifests

Only run this after verifying every URL referenced by that legacy manifest is live (`HTTP 200/302`):

```bash
node scripts/sync-legacy-updates.mjs --product pdf-planet
```

Note on **Space Browser**: `updates/space-browser.json` intentionally remains at `v2.8.1` until `Space_Browser_v3.0.0_Android.apk` and `Space_Browser_v3.0.0_Android_Universal.apk` are uploaded to GitHub Releases. Syncing partial platforms onto a combined legacy manifest that Android auto-updaters poll would break older apps.
