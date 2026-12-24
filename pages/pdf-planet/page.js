import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
  bindCopyButtons,
  openLightbox,
  renderDeviceFrame,
  renderVerifyDetails,
  renderRelatedProductsHtml,
} from "../../shared/shell.js";
import {
  loadProductBundle,
  loadActiveEcosystemBundles,
  t,
  escapeHtml,
  getLatestReleasesByPlatform,
  getHeroImageForTheme,
  getScreenshotsForTheme,
} from "../../shared/data-loader.js";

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
  let showAllThemes = false;

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
    const engines = product.engines || [];
    const heroSrc = getHeroImageForTheme(product, theme);
    const visibleShots = getScreenshotsForTheme(product, theme, showAllThemes);
    const allShots = product.assets.screenshots || [];
    const latestVer = groups.flatMap((g) => g.items).find((i) => i.release)?.release?.version || "—";

    root.innerHTML = `
      <div class="container">
        <nav class="pp-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="pp-hero">
          <div class="pp-hero-grid">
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
                <a class="pp-btn pp-btn-outline" href="#gallery">${isAr ? "شاهد الواجهة الحقيقية" : "View Real UI"}</a>
              </div>
            </div>

            ${heroSrc ? `
              <div class="pp-hero-stage" id="ppHeroStage" role="button" tabindex="0">
                ${renderDeviceFrame({
                  title: `PDF Planet — ${theme === "light" ? "Light Mode" : "Dark Mode"}`,
                  badge: `v${latestVer}`,
                  src: heroSrc,
                  alt: `PDF Planet real ${theme} interface`,
                  aspectClass: "pp-stage-aspect",
                })}
              </div>` : ""}
          </div>
        </section>

        <section id="gallery" class="pp-section">
          <div class="pp-section-head">
            <div>
              <h2>${isAr ? "لقطات حقيقية من داخل PDF Planet" : "Real PDF Planet Screenshots"}</h2>
              <p>${isAr ? "تتبدّل اللقطات تلقائياً مع الوضع الفاتح والداكن الذي تختاره — اضغط على أي صورة للتكبير." : "Screenshots automatically match your active Light or Dark theme — click any image to enlarge."}</p>
            </div>
            <div class="pp-filter-pills" role="tablist">
              <button type="button" class="pp-filter-btn ${!showAllThemes ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الثيم الحالي" : "Current Theme"}</button>
              <button type="button" class="pp-filter-btn ${showAllThemes ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "كل الوضعين" : "All Themes"}</button>
            </div>
          </div>
          <div class="pp-gallery-grid">
            ${visibleShots.map((s, idx) => `
              <button type="button" class="pp-shot-btn" data-shot-idx="${idx}">
                ${renderDeviceFrame({
                  title: s.theme === "light" ? "PDF Planet · Light" : "PDF Planet · Dark",
                  badge: s.platform === "windows" ? "Windows" : "Android",
                  src: s.src,
                  alt: s.alt,
                  aspectClass: "pp-stage-aspect",
                })}
                <span class="pp-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section id="downloads" class="pp-section">
          <div class="pp-section-head">
            <div>
              <h2>${isAr ? "الإصدارات والتحميل المباشر" : "Official Editions & Downloads"}</h2>
              <p>${isAr ? "حزم موثّقة تعمل فوراً على جهازك بدون اتصال بالإنترنت أو اشتراكات." : "Verified packages ready to run 100% offline with zero subscriptions."}</p>
            </div>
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
                        <a class="pp-btn ${edition.recommended ? "pp-btn-emerald" : "pp-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                          ${isAr ? "تحميل مباشر" : "Download"} — ${escapeHtml(release.fileSizeLabel)}
                        </a>
                        ${renderVerifyDetails(release.sha256, lang)}
                      </div>
                    ` : ""}
                  </article>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </section>

        <section id="engines" class="pp-section">
          <div class="pp-section-head">
            <div>
              <h2>${isAr ? "قوة محلية مدمجة بدون أي سيرفر خارجي" : "Bundled Offline Engine Stack"}</h2>
            </div>
          </div>
          <div class="pp-engines-grid">
            ${engines.map((e) => `
              <article class="pp-engine-card">
                <strong>${escapeHtml(e.name)}</strong>
                <span>${escapeHtml(t(e.role, lang))}</span>
              </article>
            `).join("")}
          </div>
        </section>

        <section id="capabilities" class="pp-section">
          <div class="pp-section-head">
            <div>
              <h2>${isAr ? "كل أدوات المستندات التي تحتاجها يومياً" : "Every PDF Tool You Need Daily"}</h2>
            </div>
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

        <section class="pp-section">
          <div class="pp-section-head">
            <div><h2>${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2></div>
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
            <div><h2>${isAr ? "اكتشف باقي برامج DMM" : "Explore More DMM Software"}</h2></div>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    root.querySelectorAll("[data-gallery-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showAllThemes = btn.dataset.galleryMode === "all";
        render();
      });
    });

    const lbItems = visibleShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(lbItems, Number(btn.dataset.shotIdx)));
    });

    const heroStage = root.querySelector("#ppHeroStage");
    if (heroStage) {
      const openAll = () => {
        const allLb = allShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, allShots.findIndex((s) => s.src === heroSrc));
        openLightbox(allLb, start);
      };
      heroStage.addEventListener("click", openAll);
      heroStage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
    }
  }

  render();
  onLangChange(render);
  onThemeChange(render);
}

boot();
