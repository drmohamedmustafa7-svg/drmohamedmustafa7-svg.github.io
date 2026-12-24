import { initShell, getLang, onLangChange } from "../../shared/shell.js";
import { loadProductBundle, t, escapeHtml, getLatestReleasesByPlatform } from "../../shared/data-loader.js";

const PRODUCT_ID = "example-app";

async function boot() {
  const { registry } = await initShell({ activeProductId: PRODUCT_ID });
  const { product, releases } = await loadProductBundle(PRODUCT_ID);
  const root = document.getElementById("product-root");

  function render() {
    const lang = getLang();
    const groups = getLatestReleasesByPlatform(product, releases);
    root.innerHTML = `
      <section class="tpl-hero">
        <h1>${escapeHtml(product.name)}</h1>
        <p>${escapeHtml(t(product.longDescription, lang))}</p>
      </section>
      <section>
        <h2>${lang === "ar" ? "الإصدارات والتحميل" : "Editions & Downloads"}</h2>
        ${groups.map((g) => `
          <h3>${escapeHtml(t(g.platform.label, lang))}</h3>
          <div class="tpl-grid">
            ${g.items.map(({ edition, release }) => `
              <article class="tpl-card">
                <h4>${escapeHtml(t(edition.name, lang))}</h4>
                <p>${escapeHtml(t(edition.subtitle, lang))}</p>
                ${release ? `<a href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(release.version)} — ${escapeHtml(release.fileSizeLabel)}</a>` : ""}
              </article>
            `).join("")}
          </div>
        `).join("")}
      </section>
    `;
  }

  render();
  onLangChange(render);
  void registry;
}

boot();
