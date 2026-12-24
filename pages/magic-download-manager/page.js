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

const PRODUCT_ID = "magic-download-manager";

async function boot() {
  const root = document.getElementById("mdm-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Magic Download Manager data.</div></div>`;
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
    const allCurrent = groups.flatMap((g) => g.items);
    const heroSrc = getHeroImageForTheme(product, theme);
    const visibleShots = getScreenshotsForTheme(product, theme, showAllThemes);
    const allShots = product.assets.screenshots || [];
    const primaryVer = allCurrent.find((i) => i.release)?.release?.version || "—";

    root.innerHTML = `
      <div class="container">
        <nav class="mdm-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="mdm-hero">
          <div class="mdm-hero-grid">
            <div>
              <div class="mdm-brand-row">
                <img class="mdm-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="mdm-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="mdm-lead">${escapeHtml(t(product.longDescription, lang))}</p>

              <div class="mdm-spec-strip">
                <div class="mdm-spec-cell">
                  <strong class="mono">v${escapeHtml(primaryVer)}</strong>
                  <span>${isAr ? "أحدث إصدار" : "Latest Release"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>~5 MB RAM</strong>
                  <span>${isAr ? "128 قناة تحميل" : "128 Threads"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "11 ثيماً" : "11 Themes"}</strong>
                  <span>${isAr ? "فاتح وداكن" : "Light & Dark"}</span>
                </div>
              </div>

              <div class="mdm-cta-row">
                <a class="mdm-btn mdm-btn-emerald" href="#editions">${isAr ? "مقارنة وتحميل النسخ" : "Compare & Download"}</a>
                <a class="mdm-btn mdm-btn-outline" href="#gallery">${isAr ? "لقطات البرنامج" : "Screenshots"}</a>
              </div>
            </div>

            ${heroSrc ? `
              <div class="mdm-hero-stage" id="mdmHeroShot" role="button" tabindex="0">
                ${renderDeviceFrame({
                  title: `Magic Download Manager — ${theme === "light" ? "Light Mode" : "Dark Mode"}`,
                  badge: `v${primaryVer}`,
                  src: heroSrc,
                  alt: `Magic Download Manager ${theme} preview`,
                  aspectClass: "mdm-stage-aspect",
                })}
              </div>` : ""}
          </div>
        </section>

        <section id="editions" class="mdm-section">
          <div class="mdm-section-head">
            <div>
              <h2>${isAr ? "اختر النسخة المناسبة لاستخدامك" : "Choose Your Windows Edition"}</h2>
              <p>${isAr ? "كل نسخة معروضة بشكل مستقل مع حجمها الدقيق ورابط التحميل المباشر." : "Each edition is listed separately with its exact size and direct download URL."}</p>
            </div>
          </div>

          <div class="mdm-editions-grid">
            ${allCurrent.map(({ edition, release }) => {
              const edHighlights = edition.highlights ? (edition.highlights[lang] || edition.highlights.en || []) : [];
              return `
                <article class="mdm-ed-card ${edition.recommended ? "is-rec" : ""}">
                  <div class="mdm-ed-head">
                    ${edition.badge ? `<span class="mdm-badge ${edition.recommended ? "" : "is-alt"}">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                    <span class="mdm-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                  </div>
                  <h3>${escapeHtml(t(edition.name, lang))}</h3>
                  <p class="mdm-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                  ${edHighlights.length ? `
                    <ul class="mdm-ed-list">
                      ${edHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                    </ul>
                  ` : ""}
                  ${release ? `
                    <div class="mdm-ed-meta">
                      <span>${escapeHtml(release.releaseDate)}</span>
                      <span>${escapeHtml(release.fileSizeLabel)}</span>
                    </div>
                    <div class="mdm-ed-foot">
                      <a class="mdm-btn ${edition.recommended ? "mdm-btn-emerald" : "mdm-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                        ${isAr ? "تحميل مباشر" : "Download"} (${escapeHtml(release.fileSizeLabel)})
                      </a>
                      ${release.sha256 ? renderVerifyDetails(release.sha256, lang) : `
                        <div class="mdm-hash-missing">${isAr ? "بصمة SHA-256 لم تُنشر رسمياً لهذا الملف بعد." : "Official SHA-256 checksum not yet published for this package."}</div>
                      `}
                    </div>
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>
        </section>

        <section id="gallery" class="mdm-section">
          <div class="mdm-section-head">
            <div>
              <h2>${isAr ? "لقطات من داخل Magic Download Manager" : "Screenshots"}</h2>
              <p>${isAr ? "تتبدّل الصور تلقائياً بين الوضع الفاتح والداكن حسب اختيارك." : "Screenshots automatically swap between Light and Dark modes."}</p>
            </div>
            <div class="mdm-filter-pills" role="tablist">
              <button type="button" class="mdm-filter-btn ${!showAllThemes ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الثيم الحالي" : "Current Theme"}</button>
              <button type="button" class="mdm-filter-btn ${showAllThemes ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "كل الوضعين" : "All Themes"}</button>
            </div>
          </div>
          <div class="mdm-gallery-grid">
            ${visibleShots.map((s, idx) => `
              <button type="button" class="mdm-shot-btn" data-shot-idx="${idx}">
                ${renderDeviceFrame({
                  title: s.theme === "light" ? "MDM · Light" : "MDM · Dark",
                  badge: "Windows",
                  src: s.src,
                  alt: s.alt,
                  aspectClass: "mdm-stage-aspect",
                })}
                <span class="mdm-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "ماذا يوفّر لك Magic Download Manager؟" : "What Magic Download Manager Saves You"}</h2></div>
          </div>
          <div class="mdm-feat-grid">
            ${(product.features || []).map((f) => `
              <article class="mdm-feat-card">
                <div class="mdm-feat-icon" aria-hidden="true">${escapeHtml(f.icon || "•")}</div>
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2></div>
          </div>
          <div class="mdm-guide-grid">
            ${(product.guideSteps || []).map((st, i) => `
              <article class="mdm-step">
                <div class="mdm-step-num">0${i + 1}</div>
                <h3>${escapeHtml(t(st.title, lang))}</h3>
                <p>${escapeHtml(t(st.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2></div>
          </div>
          <div class="mdm-faq-list">
            ${(product.faqs || []).map((fq, i) => `
              <details class="mdm-faq-item" ${i === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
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
    const heroShot = root.querySelector("#mdmHeroShot");
    if (heroShot) {
      const openAll = () => {
        const allLb = allShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, allShots.findIndex((s) => s.src === heroSrc));
        openLightbox(allLb, start);
      };
      heroShot.addEventListener("click", openAll);
      heroShot.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
    }
  }

  render();
  onLangChange(render);
  onThemeChange(render);
}

boot();
