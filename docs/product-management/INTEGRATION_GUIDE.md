# Cross-Repository Integration Guide

Because application source code lives in separate repositories (or local PC workspaces), an AI agent opened inside an application repository **does not automatically see this central website repository**.

## How External AI Developers Access Central Rules

Every application repository receives an `AGENTS.md` file at its root containing **stable raw GitHub URLs** pointing directly to the public central repo (`drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io`):

- **Master Rules:** `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/MASTER_RULES.md`
- **Product Registry:** `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/PRODUCT_REGISTRY.json`
- **Developer Workflow:** `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/DEVELOPER_WORKFLOW.md`
- **Release Management:** `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/docs/product-management/RELEASE_MANAGEMENT.md`
- **Product Config Template:** `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/<product-id>/product.json`
- **Product Releases:** `https://raw.githubusercontent.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/main/products/<product-id>/releases.json`

Because `drmohamedmustafa7-svg.github.io` is a **public** repository, any agent with outbound HTTPS read access can fetch those files directly with `curl -sL <url>` without extra tokens. If working offline on a PC, keep a local clone of `drmohamedmustafa7-svg.github.io` beside your app repos and read the files directly.

---

## Actual Integration Status of All Four Official Products

**IMPORTANT:** None of the four application source repositories have been modified in this task because they were not accessible from this remote environment. Do NOT consider any app repo integrated until its `AGENTS.md` is actually committed and verified.

| Product ID | App Repository Visibility | Status | Ready-to-Install Template |
|------------|--------------------------|--------|---------------------------|
| `star-player` | Not visible in current GitHub App installation | `manual-required` | `templates/repos/star-player/AGENTS.md` |
| `space-browser` | Not visible in current GitHub App installation | `manual-required` | `templates/repos/space-browser/AGENTS.md` |
| `magic-download-manager` | Private repo `drmohamedmustafa7-svg/adm` exists, returned `HTTP 403 Resource not accessible by integration` | `manual-required` | `templates/repos/magic-download-manager/AGENTS.md` |
| `pdf-planet` | Not visible in current GitHub App installation | `manual-required` | `templates/repos/pdf-planet/AGENTS.md` |

---

## Exact Steps to Install `AGENTS.md` in Each Application Repository

1. **Copy the pre-filled file** from this central repository into the root of the corresponding app repository:
   - Star Player repo root → copy `templates/repos/star-player/AGENTS.md` to `./AGENTS.md`
   - Space Browser repo root → copy `templates/repos/space-browser/AGENTS.md` to `./AGENTS.md`
   - Magic Download Manager (`adm`) repo root → copy `templates/repos/magic-download-manager/AGENTS.md` to `./AGENTS.md`
   - PDF Planet repo root → copy `templates/repos/pdf-planet/AGENTS.md` to `./AGENTS.md`
2. *(Optional automated dispatch)* To let an app repo trigger website release updates automatically via `repository_dispatch`:
   - Create a fine-grained GitHub Personal Access Token scoped **only** to `drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io` with `Contents: Read and write` (for `repository_dispatch`, `actions` write / `contents` write).
   - Store it as a GitHub Actions Secret (e.g., `ECOSYSTEM_DISPATCH_TOKEN`) inside the app repo — never commit it to source control.
   - POST to `https://api.github.com/repos/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/dispatches` with `event_type: "product-release"` and the `client_payload` format documented in `RELEASE_MANAGEMENT.md`.
3. **Commit & push `AGENTS.md`** in each app repo and verify by asking an AI agent inside that repo: *"What is this app's product ID and where are its central ecosystem rules?"*
4. Once verified, update `repository.integrationStatus` in `docs/product-management/PRODUCT_REGISTRY.json` from `"manual-required"` to `"connected"`.
