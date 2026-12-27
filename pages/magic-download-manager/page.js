import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
  optImg,
  detectUserPlatform,
  isMobileViewport,
  platformIcon,
  bindCopyButtons,
  openLightbox,
  renderDeviceFrame,
  renderDualDeviceFrame,
  renderMobilePromoFrame,
  renderVerifyDetails,
  renderRelatedProductsHtml,
} from "../../shared/shell.js?v=11";
import {
  loadProductBundle,
  loadActiveEcosystemBundles,
  onEcosystemUpdate,
  t,
  escapeHtml,
  getLatestReleasesByPlatform,
  getHeroImageForContext,
  getMobilePromoForContext,
  getMobileScreenForContext,
  getScreenshotsForContext,
} from "../../shared/data-loader.js?v=11";

const PRODUCT_ID = "magic-download-manager";

async function boot() {
  const root = document.getElementById("mdm-root");
  let bundle, eco;
  try {
    [, bundle, eco] = await Promise.all([
      initShell({ activeProductId: PRODUCT_ID }),
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Magic Download Manager data.</div></div>`;
    return;
  }

  let { product, releases } = bundle;
  const userPlatform = detectUserPlatform();
  let previewDevice = isMobileViewport() ? "mobile" : "desktop";
  let galleryMode = "match";

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const desktopSrc = getHeroImageForContext(product, theme, lang);
    const mobilePromoSrc = getMobilePromoForContext(product, theme, lang);
    const mobileScreenSrc = getMobileScreenForContext(product, theme, lang);
    const allShots = product.assets.screenshots || [];

    let visibleShots = allShots;
    if (galleryMode === "match") {
      visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: false });
    } else if (galleryMode === "mobile") {
      visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: true }).filter((s) => s.group === "mobile");
    } else if (galleryMode === "desktop") {
      visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: true }).filter((s) => s.group === "desktop");
    }

    const winVer = groups.find((g) => g.platform.id === "windows")?.items?.[0]?.release?.version || "—";
    const androidVer = groups.find((g) => g.platform.id === "android")?.items?.[0]?.release?.version || "—";
    const modeTitle = `${theme === "light" ? "Light" : "Dark"} · ${isAr ? "عربي" : "EN"}`;
    const activeHeroSrc = previewDevice === "mobile" ? mobilePromoSrc : desktopSrc;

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
                <img class="mdm-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(product.name)} Logo" width="68" height="68" loading="eager" decoding="async" />
                <div>
                  <span class="mdm-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;">
                    <h1>${escapeHtml(product.name)}</h1>
                    <span class="mdm-ver">v${escapeHtml(previewDevice === "mobile" ? androidVer : winVer)}</span>
                  </div>
                </div>
              </div>
              <p class="mdm-lead">${escapeHtml(t(product.longDescription, lang))}</p>

              <div class="mdm-spec-strip">
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "سرعة عالية" : "Fast Speed"}</strong>
                  <span>${isAr ? "للكمبيوتر والموبايل" : "PC & Android"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "ثيمات متعددة" : "Rich Themes"}</strong>
                  <span>${isAr ? "فاتحة وداكنة" : "Light & Dark"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "تحديث تلقائي" : "Auto-Update"}</strong>
                  <span>${isAr ? "دائماً على أحدث نسخة" : "Always up to date"}</span>
                </div>
              </div>

              <div class="mdm-cta-row">
                <a class="mdm-btn mdm-btn-emerald" href="#editions">${isAr ? "اختار نسختك وحمّل" : "Download Now"}</a>
                <a class="mdm-btn mdm-btn-outline" href="#gallery">${isAr ? "شاهد الصور" : "Screenshots"}</a>
              </div>
            </div>

            <div>
              <div style="display:flex;justify-content:center;margin-bottom:12px;">
                <div class="device-switcher" role="tablist">
                  <button type="button" class="device-switch-btn ${previewDevice === "desktop" ? "is-active" : ""}" data-hero-dev="desktop">🖥️ ${isAr ? "الكمبيوتر" : "Desktop"}</button>
                  <button type="button" class="device-switch-btn ${previewDevice === "mobile" ? "is-active" : ""}" data-hero-dev="mobile">📱 ${isAr ? "الموبايل" : "Mobile"}</button>
                </div>
              </div>
              ${previewDevice === "mobile" && mobilePromoSrc ? `
                <div class="mdm-hero-stage" id="mdmHeroShot" role="button" tabindex="0">
                  ${renderMobilePromoFrame({
                    src: mobilePromoSrc,
                    mobileScreenSrc,
                    alt: `Magic Download Manager mobile preview ${theme} ${lang}`,
                    badge: `📱 ${isAr ? "أندرويد" : "Android"} · v${androidVer}`,
                    aspectClass: "mdm-stage-aspect",
                  })}
                </div>
              ` : desktopSrc ? `
                <div class="mdm-hero-stage" id="mdmHeroShot" role="button" tabindex="0" style="padding-bottom:14px;">
                  ${renderDualDeviceFrame({
                    title: `Magic Download Manager — ${modeTitle}`,
                    badge: `v${winVer}`,
                    desktopSrc,
                    mobileScreenSrc,
                    alt: `Magic Download Manager ${theme} ${lang} interface`,
                    phoneAlt: `Magic Download Manager Android preview`,
                    aspectClass: "mdm-stage-aspect",
                    phoneClickAttr: `data-hero-dev="mobile"`,
                    phoneHint: isAr ? "اعرض صور الموبايل" : "Switch to Mobile view",
                  })}
                </div>` : ""}
            </div>
          </div>
        </section>

        <section id="editions" class="mdm-section">
          <div class="mdm-section-head">
            <div>
              <h2>${isAr ? "اختر النسخة المناسبة لجهازك" : "Pick Your Download"}</h2>
              <p>${isAr ? "نسخ مباشرة ومحدثة تلقائياً للكمبيوتر (ويندوز) والموبايل (أندرويد)." : "Direct downloads with built-in updates for Windows PC and Android."}</p>
            </div>
          </div>

          ${groups.map(({ platform, items }) => {
            const isMatch = userPlatform && platform.id === userPlatform;
            return `
              <div class="mdm-platform-block">
                <div class="mdm-platform-head">
                  <h3>${escapeHtml(t(platform.label, lang))} ${isMatch ? `<span class="mdm-badge" style="margin-inline-start:8px;">✨ ${isAr ? "مناسبة لجهازك" : "For your device"}</span>` : ""}</h3>
                  <span>${escapeHtml(t(platform.requirements, lang))}</span>
                </div>
                <div class="mdm-editions-grid">
                  ${items.map(({ edition, release }) => {
                    const icon = platformIcon(edition.platform);
                    const btnPrefix = edition.id === "android-arm64"
                      ? (isAr ? "تحميل للهواتف الحديثة" : "Download (Modern Phones)")
                      : edition.id === "android-universal"
                        ? (isAr ? "تحميل لجميع الهواتف" : "Download (All Phones)")
                        : (isAr ? "تحميل للكمبيوتر" : "Download for Windows");
                    const edHighlights = edition.highlights ? (edition.highlights[lang] || edition.highlights.en || []) : [];
                    return `
                      <article class="mdm-ed-card ${edition.recommended ? "is-rec" : ""}">
                        <div class="mdm-ed-head">
                          ${edition.badge ? `<span class="mdm-badge ${edition.recommended ? "" : "is-alt"}">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                          <span class="mdm-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                        </div>
                        <h4>${icon} ${escapeHtml(t(edition.name, lang))}</h4>
                        <p class="mdm-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                        ${edHighlights.length ? `
                          <ul class="mdm-ed-list">
                            ${edHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                          </ul>
                        ` : ""}
                        ${release ? `
                          <div class="mdm-ed-meta">
                            <span>${escapeHtml(release.fileSizeLabel)}</span>
                            <span>${escapeHtml(release.releaseDate)}</span>
                          </div>
                          <div class="mdm-ed-foot">
                            <a class="mdm-btn ${edition.recommended ? "mdm-btn-emerald" : "mdm-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                              ${icon} ${escapeHtml(btnPrefix)} (${escapeHtml(release.fileSizeLabel)})
                            </a>
                            ${release.sha256 ? renderVerifyDetails(release.sha256, lang, { fileName: release.fileName, releaseDate: release.releaseDate }) : ""}
                          </div>
                        ` : ""}
                      </article>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </section>

        <section id="gallery" class="mdm-section">
          <div class="mdm-section-head">
            <div>
              <h2>${isAr ? "صور البرنامج" : "Screenshots"}</h2>
              <p>${isAr ? "تتبدل الصور تلقائياً لتطابق الوضع واللغة." : "Images switch automatically to match your theme and language."}</p>
            </div>
            <div class="mdm-filter-pills" role="tablist">
              <button type="button" class="mdm-filter-btn ${galleryMode === "match" ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الوضع الحالي" : "Current"}</button>
              <button type="button" class="mdm-filter-btn ${galleryMode === "mobile" ? "is-active" : ""}" data-gallery-mode="mobile">📱 ${isAr ? "الموبايل" : "Mobile"}</button>
              <button type="button" class="mdm-filter-btn ${galleryMode === "desktop" ? "is-active" : ""}" data-gallery-mode="desktop">🖥️ ${isAr ? "الكمبيوتر" : "Desktop"}</button>
              <button type="button" class="mdm-filter-btn ${galleryMode === "all" ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "الكل" : "All"}</button>
            </div>
          </div>
          <div class="mdm-gallery-grid">
            ${visibleShots.map((s, idx) => {
              const isPortraitPhone = s.group === "mobile" && (s.src.includes("mobile-screen") || s.src.includes("mobile-downloads") || s.src.includes("mobile-themes"));
              return `
                <button type="button" class="mdm-shot-btn" data-shot-idx="${idx}">
                  ${isPortraitPhone ? `
                    <div class="mdm-mobile-frame">
                      <img src="${escapeHtml(optImg(s.src, "shot"))}" alt="${escapeHtml(s.alt)}" loading="lazy" decoding="async" fetchpriority="low" />
                    </div>
                  ` : renderDeviceFrame({
                    title: `MDM · ${s.group === "mobile" ? "Android" : "Windows"} · ${s.theme === "light" ? "Light" : "Dark"}${s.lang && s.lang !== "any" ? ` · ${s.lang === "en" ? "EN" : "عربي"}` : ""}`,
                    badge: s.group === "mobile" ? "Android" : "Windows",
                    src: s.src,
                    alt: s.alt,
                    aspectClass: "mdm-stage-aspect",
                    loading: "lazy",
                    fetchPriority: "low",
                  })}
                  <span class="mdm-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
                </button>
              `;
            }).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "المميزات اليومية" : "Everyday Highlights"}</h2></div>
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
            <div><h2>${isAr ? "ابدأ في خطوات بسيطة" : "Get Started in Minutes"}</h2></div>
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
            <div><h2>${isAr ? "أسئلة شائعة" : "Helpful Questions"}</h2></div>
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
            <div><h2>${isAr ? "تطبيقات أخرى قد تعجبك" : "More DMM Apps"}</h2></div>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    root.querySelectorAll("[data-hero-dev]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        previewDevice = btn.dataset.heroDev === "mobile" ? "mobile" : "desktop";
        render();
      });
    });

    root.querySelectorAll("[data-gallery-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        galleryMode = btn.dataset.galleryMode;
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
        const start = Math.max(0, allShots.findIndex((s) => s.src === activeHeroSrc));
        openLightbox(allLb, start);
      };
      heroShot.addEventListener("click", openAll);
      heroShot.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
    }
  }

  render();
  onEcosystemUpdate(async () => {
    [bundle, eco] = await Promise.all([loadProductBundle(PRODUCT_ID), loadActiveEcosystemBundles()]);
    product = bundle.product;
    releases = bundle.releases;
    render();
  });
  onLangChange(render);
  onThemeChange(render);
}

boot();
