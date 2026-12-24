import { initShell, getLang, onLangChange, bindCopyButtons, openLightbox, renderRelatedProductsHtml } from "../../shared/shell.js";
import { loadProductBundle, loadActiveEcosystemBundles, t, escapeHtml, getLatestReleasesByPlatform } from "../../shared/data-loader.js";

const PRODUCT_ID = "space-browser";

async function boot() {
  const root = document.getElementById("space-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Space Browser data.</div></div>`;
    return;
  }

  const { product, releases } = bundle;

  function render() {
    const lang = getLang();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
    const shots = product.assets.screenshots || [];
    const knownIssues = releases.knownIssues || [];

    root.innerHTML = `
      <div class="container">
        <nav class="sb-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="sb-hero">
          <div class="sb-hero-grid">
            <div>
              <div class="sb-identity">
                <img class="sb-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="sb-cat">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="sb-lead">${escapeHtml(t(product.longDescription, lang))}</p>
              <ul class="sb-bullet-list">
                ${(product.highlights || []).map((h) => `<li>${escapeHtml(t(h, lang))}</li>`).join("")}
              </ul>
              <div class="sb-cta-row">
                <a class="sb-btn sb-btn-cyan" href="#downloads">${isAr ? "اختر نسختك وحمّل الآن" : "Choose Your Edition"}</a>
                <a class="sb-btn sb-btn-ghost" href="#gallery">${isAr ? "معرض الصور" : "View Screenshots"}</a>
              </div>
            </div>

            ${product.assets.heroImage ? `
              <div class="sb-preview-frame" id="sbHeroPreview" role="button" tabindex="0">
                <img src="${escapeHtml(product.assets.heroImage)}" alt="Space Browser Desktop Preview" />
                <div class="sb-preview-meta">
                  <span>${escapeHtml(t(product.tagline, lang))}</span>
                  <span>${isAr ? "اضغط للتكبير" : "Click to zoom"}</span>
                </div>
              </div>
            ` : ""}
          </div>
        </section>

        <section id="downloads" class="sb-section">
          <div class="sb-section-head">
            <h2>${isAr ? "التحميلات الرسمية حسب المنصة" : "Official Downloads by Platform"}</h2>
            <p>${isAr ? "كل منصة تعرض أحدث إصدار موثّق وشغّال فعلياً مع بصمة التحقق SHA-256." : "Each platform serves its latest verified live release with exact SHA-256 checksums."}</p>
          </div>

          ${knownIssues.map((ki) => `<div class="sb-notice">${escapeHtml(t(ki.summary, lang))}</div>`).join("")}

          <div style="margin-top:24px;">
            ${groups.map(({ platform, items }) => {
              const pVers = [...new Set(items.map((i) => i.release?.version).filter(Boolean))].map((v) => `v${v}`).join(" / ");
              return `
                <div class="sb-platform-block">
                  <div class="sb-platform-head">
                    <h3>${escapeHtml(t(platform.label, lang))}</h3>
                    <span class="sb-platform-ver">${escapeHtml(pVers || "—")}</span>
                  </div>
                  <div class="sb-editions-grid">
                    ${items.map(({ edition, release }) => `
                      <article class="sb-ed-card ${edition.recommended ? "is-rec" : ""}">
                        <div class="sb-ed-head">
                          ${edition.badge ? `<span class="sb-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                          <span class="sb-ver-chip">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                        </div>
                        <h4>${escapeHtml(t(edition.name, lang))}</h4>
                        <p class="sb-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                        ${release ? `
                          <div class="sb-ed-meta">
                            <span>${escapeHtml(release.releaseDate)}</span>
                            <span>${escapeHtml(release.fileSizeLabel)}</span>
                          </div>
                          <p class="sb-ed-notes">${escapeHtml(t(release.changelog, lang))}</p>
                          <div class="sb-ed-foot">
                            <a class="sb-btn ${edition.recommended ? "sb-btn-cyan" : "sb-btn-ghost"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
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
              `;
            }).join("")}
          </div>
        </section>

        <section id="gallery" class="sb-section">
          <div class="sb-section-head">
            <h2>${isAr ? "لقطات من داخل Space Browser" : "Inside Space Browser"}</h2>
            <p>${isAr ? "اضغط على أي صورة لعرضها بالحجم الكامل." : "Click any screenshot to inspect full size."}</p>
          </div>
          <div class="sb-gallery-grid">
            ${shots.map((s, idx) => `
              <button type="button" class="sb-shot-card" data-shot-idx="${idx}">
                <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt)}" loading="lazy" />
                <span class="sb-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="sb-section">
          <div class="sb-section-head">
            <h2>${isAr ? "كيف يغيّر Space Browser تجربتك اليومية؟" : "How Space Browser Improves Your Day"}</h2>
          </div>
          <div class="sb-feat-grid">
            ${(product.features || []).map((f) => `
              <article class="sb-feat-card">
                <div class="sb-feat-icon" aria-hidden="true">${escapeHtml(f.icon || "•")}</div>
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="sb-section">
          <div class="sb-section-head">
            <h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2>
          </div>
          <div class="sb-guide-grid">
            ${(product.guideSteps || []).map((st, i) => `
              <article class="sb-step">
                <div class="sb-step-num">0${i + 1}</div>
                <h3>${escapeHtml(t(st.title, lang))}</h3>
                <p>${escapeHtml(t(st.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="sb-section">
          <div class="sb-section-head">
            <h2>${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2>
          </div>
          <div class="sb-faq-list">
            ${(product.faqs || []).map((fq, i) => `
              <details class="sb-faq-item" ${i === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        ${archived.length > 0 ? `
          <section class="sb-section">
            <details class="sb-history">
              <summary>${isAr ? "سجل الإصدارات السابقة" : "Release History"} (${archived.length})</summary>
              <div class="sb-table-wrap">
                <table class="sb-table">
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

        <section class="sb-section">
          <div class="sb-section-head">
            <h2>${isAr ? "استكشف تطبيقات أخرى في المنظومة" : "More Applications in the Ecosystem"}</h2>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    const lbItems = shots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(lbItems, Number(btn.dataset.shotIdx)));
    });
    const heroPreview = root.querySelector("#sbHeroPreview");
    if (heroPreview) {
      const openH = () => openLightbox(lbItems, 0);
      heroPreview.addEventListener("click", openH);
      heroPreview.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openH(); } });
    }
  }

  render();
  onLangChange(render);
}

boot();
