import { initShell, getLang, onLangChange, bindCopyButtons, renderRelatedProductsHtml } from "../../shared/shell.js";
import { loadProductBundle, loadActiveEcosystemBundles, t, escapeHtml, getLatestReleasesByPlatform } from "../../shared/data-loader.js";

const PRODUCT_ID = "pdf-planet";

async function boot() {
  const root = document.getElementById("pdf-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load PDF Planet data.</div></div>`;
    return;
  }

  const { product, releases } = bundle;

  function render() {
    const lang = getLang();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
    const engines = product.engines || [];
    const missingNote = product.assets?.missingAssetsNote ? t(product.assets.missingAssetsNote, lang) : "";

    root.innerHTML = `
      <div class="container">
        <nav class="pp-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="pp-hero">
          <div class="pp-hero-sheet">
            <div>
              <div class="pp-identity">
                <img class="pp-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="pp-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="pp-lead">${escapeHtml(t(product.longDescription, lang))}</p>
              <div class="pp-guarantees">
                <span class="pp-tag">${isAr ? "محلي 100% — بدون سحابة" : "100% Offline — Zero Cloud"}</span>
                <span class="pp-tag is-warm">${isAr ? "ZERO INTERNET على أندرويد" : "ZERO INTERNET on Android"}</span>
                <span class="pp-tag">${isAr ? "عربي RTL / English LTR" : "Arabic RTL / English LTR"}</span>
              </div>
              <div class="pp-cta-row">
                <a class="pp-btn pp-btn-emerald" href="#downloads">${isAr ? "اختر نسختك وحمّل الآن" : "Choose Edition & Download"}</a>
                <a class="pp-btn pp-btn-paper" href="#capabilities">${isAr ? "مصفوفة الأدوات" : "Capabilities"}</a>
              </div>
            </div>

            <aside class="pp-spec-card" aria-label="Offline Engine Stack">
              <h2 class="pp-spec-title">${isAr ? "المحركات المحلية المدمجة" : "Bundled Offline Engines"}</h2>
              ${engines.map((e) => `
                <div class="pp-engine-row">
                  <strong>${escapeHtml(e.name)}</strong>
                  <span>${escapeHtml(t(e.role, lang))}</span>
                </div>
              `).join("")}
            </aside>
          </div>
        </section>

        <section id="downloads" class="pp-section">
          <div class="pp-section-head">
            <h2>${isAr ? "الإصدارات والتحميل المباشر" : "Official Editions & Downloads"}</h2>
            <p>${isAr ? "حزم موثّقة ببصمات SHA-256 تعمل بالكامل بدون اتصال بالإنترنت." : "Verified SHA-256 packages built to run completely offline."}</p>
          </div>

          ${groups.map(({ platform, items }) => `
            <div class="pp-platform-block">
              <div class="pp-platform-head">
                <h3>${escapeHtml(t(platform.label, lang))}</h3>
                <span>${escapeHtml(t(platform.requirements, lang))}</span>
              </div>
              <div class="pp-editions-grid">
                ${items.map(({ edition, release }) => `
                  <article class="pp-ed-card ${edition.recommended ? "is-rec" : ""}">
                    <div class="pp-ed-top">
                      ${edition.badge ? `<span class="pp-ed-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                      <span class="pp-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                    </div>
                    <h4>${escapeHtml(t(edition.name, lang))}</h4>
                    <p class="pp-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                    ${release ? `
                      <div class="pp-ed-meta">
                        <span>${escapeHtml(release.releaseDate)}</span>
                        <span>${escapeHtml(release.fileSizeLabel)}</span>
                      </div>
                      <p class="pp-ed-notes">${escapeHtml(t(release.changelog, lang))}</p>
                      <div class="pp-ed-foot">
                        <a class="pp-btn ${edition.recommended ? "pp-btn-emerald" : "pp-btn-paper"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                          ${isAr ? "تحميل مباشر" : "Download"} — ${escapeHtml(release.fileSizeLabel)}
                        </a>
                        ${release.sha256 ? `
                          <div class="shell-hash-row">
                            <code class="shell-hash-code">SHA-256: ${escapeHtml(release.sha256)}</code>
                            <button type="button" class="shell-copy-btn" data-copy-value="${escapeHtml(release.sha256)}">${isAr ? "نسخ" : "Copy"}</button>
                          </div>
                        ` : ""}
                      </div>
                    ` : ""}
                  </article>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </section>

        <section id="capabilities" class="pp-section">
          <div class="pp-section-head">
            <h2>${isAr ? "مصفوفة القدرات والأدوات" : "Capability Matrix"}</h2>
            <p>${isAr ? "مبني بمعمارية نظيفة وآمنة ذاكرياً بلغة Rust مع احترام كامل للخصوصية والملف الأصلي." : "Engineered with a memory-safe Rust core keeping your originals safe and private."}</p>
          </div>
          <div class="pp-cap-grid">
            ${(product.features || []).map((f) => `
              <article class="pp-cap-card">
                ${f.tag ? `<span class="pp-cap-tag">${escapeHtml(t(f.tag, lang))}</span>` : ""}
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        ${missingNote ? `
          <section class="pp-section">
            <div class="pp-note-box">
              <strong>${isAr ? "ملاحظة حول لقطات الشاشة:" : "Screenshots Notice:"}</strong>
              ${escapeHtml(missingNote)}
            </div>
          </section>
        ` : ""}

        <section class="pp-section">
          <div class="pp-section-head">
            <h2>${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2>
          </div>
          <div class="pp-faq-list">
            ${(product.faqs || []).map((fq, i) => `
              <details class="pp-faq-item" ${i === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        ${archived.length > 0 ? `
          <section class="pp-section">
            <details class="pp-history">
              <summary>${isAr ? "سجل الإصدارات السابقة" : "Archived Release History"} (${archived.length})</summary>
              <div class="pp-table-wrap">
                <table class="pp-table">
                  <thead>
                    <tr>
                      <th>${isAr ? "الإصدار" : "Version"}</th>
                      <th>${isAr ? "المنصة" : "Platform"}</th>
                      <th>${isAr ? "الملف" : "File"}</th>
                      <th>${isAr ? "التاريخ" : "Date"}</th>
                      <th>${isAr ? "الحجم" : "Size"}</th>
                      <th>${isAr ? "رابط" : "Link"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${archived.map((r) => `
                      <tr>
                        <td class="mono">v${escapeHtml(r.version)}</td>
                        <td>${escapeHtml(r.platform)}</td>
                        <td class="mono">${escapeHtml(r.fileName)}</td>
                        <td class="mono">${escapeHtml(r.releaseDate)}</td>
                        <td class="mono">${escapeHtml(r.fileSizeLabel)}</td>
                        <td><a href="${escapeHtml(r.downloadUrl)}" target="_blank" rel="noopener noreferrer">${isAr ? "تحميل" : "Download"}</a></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </details>
          </section>
        ` : ""}

        <section class="pp-section">
          <div class="pp-section-head">
            <h2>${isAr ? "استكشف تطبيقات أخرى في المنظومة" : "More Applications in the Ecosystem"}</h2>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);
  }

  render();
  onLangChange(render);
}

boot();
