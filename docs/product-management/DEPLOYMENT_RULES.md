# Deployment Rules & Hosting Reality

## Current Hosting Architecture

- **Host:** GitHub Pages (`build_type: "legacy"`, branch `main`, root directory `/`)
- **Jekyll Bypass:** `.nojekyll` is present at the repository root so JSON/CSS/JS/dot paths are served verbatim.
- **HTTPS:** Enforced (`https://drmohamedmustafa7-svg.github.io/`).
- **Build Step:** None (zero-bundler static HTML + native ES Modules + JSON data fetched live at runtime).

---

## Important Transparency About Deployment Independence

**Honest statement:** GitHub Pages publishes the entire repository tree from `main:/` as **one shared static deployment** (`pages-build-deployment`). Therefore:

- **What IS fully independent:**
  - Product data (`products/<id>/product.json` and `products/<id>/releases.json`).
  - Product visual design, layout, CSS, and JS (`pages/<id>/page.css`, `page.js`, `<product>.html`).
  - Release publishing logic (`scripts/publish-release.mjs` + serialized `publish-product-release.yml`).
  - Simultaneous updates to two different products never overwrite each other.
  - Editing one product never requires editing `index.html` or any other product.
- **What IS shared:**
  - GitHub Pages runs a single `pages-build-deployment` publish whenever commits land on `main`. Because there is no build step, this publish completes quickly and serves the exact committed files.

## Achieving True Per-Product Deployment in the Future (Optional)

If true zero-shared-republish hosting is ever required:
1. Deploy each product page to its own subdomain/Cloudflare Pages project or repo (e.g., `pdf-planet.example.com`) pulling `PRODUCT_REGISTRY.json` from this central repo, OR
2. Serve `products/<id>/releases.json` from a standalone data branch/CDN while product pages fetch JSON dynamically with `?v=<timestamp>` cache-busting (already implemented in `shared/data-loader.js`).

## Deployment Rules

1. Never remove `.nojekyll`.
2. Never commit generated temp files (`*.tmp`, `.release.lock`, `node_modules`).
3. Always ensure `validate-ecosystem.yml` passes on `main` (never ignore red CI checks).
4. Always use `https://` for external links and `./` relative paths for internal site routes/assets so the site works both locally and on GitHub Pages.
5. Never store API tokens, PATs, or private keys anywhere in this public repository.
