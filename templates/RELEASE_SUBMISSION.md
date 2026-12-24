# Release Submission Template

Copy this payload and replace all placeholder values before calling `node scripts/publish-release.mjs --product <id> --payload <file.json>` or triggering `.github/workflows/publish-product-release.yml`.

```json
{
  "releaseId": "<product-id>-<version>-<edition-id>",
  "productId": "<product-id>",
  "tag": "<github-release-tag>",
  "platform": "<platform-id-from-product.json>",
  "edition": "<edition-id-from-product.json>",
  "version": "1.0.0",
  "releaseDate": "YYYY-MM-DD",
  "fileName": "<exact-uploaded-asset-name>",
  "fileSizeBytes": 12345678,
  "fileSizeLabel": "11.77 MB",
  "downloadUrl": "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/<tag>/<exact-uploaded-asset-name>",
  "sha256": null,
  "changelog": {
    "ar": "ملخص التحديث بالعربية...",
    "en": "Concise English changelog..."
  },
  "channel": "stable"
}
```

Verification checklist:
- [ ] Asset is already uploaded to the GitHub Release and returns `HTTP 200/302`.
- [ ] `fileSizeBytes` equals the exact byte size reported by GitHub Releases.
- [ ] `sha256` is the exact lowercase 64-character SHA-256 hex digest, or `null` if unavailable.
- [ ] `platform` and `edition` exist inside `products/<product-id>/product.json`.
- [ ] Passing an array `[ { ... }, { ... } ]` updates multiple editions of the **same** product atomically in one lock acquisition.
