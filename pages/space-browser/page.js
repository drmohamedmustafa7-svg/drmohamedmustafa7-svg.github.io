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

const PRODUCT_ID = "space-browser";

async function boot() {
  const root = document.getElementById("space-root");
  let bundle, eco;
  try {
    [, bundle, eco] = await Promise.all([
      initShell({ activeProductId: PRODUCT_ID }),
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Space Browser data.</div></div>`;
    return;
  }

  let { product, releases } = bundle;
  const userPlatform = detectUserPlatform();
  let previewDevice = isMobileViewport() ? "mobile" : "desktop";
  let galleryMode = "match"; // "match" | "mobile" | "desktop" | "all"

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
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

    const topWinVer = groups.find((g) => g.platform.id === "windows")?.items[0]?.release?.version || "—";
    const topAndVer = groups.find((g) => g.platform.id === "android")?.items[0]?.release?.version || "—";
    const modeTitle = `${theme === "light" ? "Frost Light" : "Space Dark"} · ${isAr ? "عربي" : "EN"}`;
    const activeHeroSrc = previewDevice === "mobile" ? mobilePromoSrc : desktopSrc;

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
                <img class="sb-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(product.name)} Logo" width="68" height="68" loading="eager" decoding="async" />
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
                <a class="sb-btn sb-btn-cyan" href="#downloads">${isAr ? "اختار نسختك وحمّل" : "Choose Your Edition"}</a>
                <a class="sb-btn sb-btn-ghost" href="#gallery">${isAr ? "شاهد صور المتصفح" : "View Screenshots"}</a>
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
                <div class="sb-hero-stage" id="sbHeroPreview" role="button" tabindex="0">
                  ${renderMobilePromoFrame({
                    src: mobilePromoSrc,
                    mobileScreenSrc,
                    alt: `Space Browser mobile promo ${theme} ${lang}`,
                    badge: `📱 ${isAr ? "أندرويد" : "Android"} · v${topAndVer}`,
                    aspectClass: "sb-stage-aspect",
                  })}
                </div>
              ` : desktopSrc ? `
                <div class="sb-hero-stage" id="sbHeroPreview" role="button" tabindex="0" style="padding-bottom:14px;">
                  ${renderDualDeviceFrame({
                    title: `Space Browser — ${modeTitle}`,
                    badge: `v${topWinVer}`,
                    desktopSrc,
                    mobileScreenSrc,
                    alt: `Space Browser ${theme} ${lang} preview`,
                    phoneAlt: `Space Browser Android preview`,
                    aspectClass: "sb-stage-aspect",
                    phoneClickAttr: `data-hero-dev="mobile"`,
                    phoneHint: isAr ? "اعرض صور الموبايل" : "Switch to Mobile view",
                  })}
                </div>` : ""}
            </div>
          </div>
        </section>

        <section id="downloads" class="sb-section">
          <div class="sb-section-head">
            <div>
              <h2>${isAr ? "اختر النسخة المناسبة لجهازك" : "Pick the Right Download for Your Device"}</h2>
              <p>${isAr ? "نسخ الكمبيوتر (ويندوز) 🖥️ للابتوب والكمبيوتر، ونسخة أندرويد 📱 للموبايل والتابلت." : "Windows PC 🖥️ for computers, Android 📱 for phones & tablets."}</p>
            </div>
          </div>

          ${groups.map(({ platform, items }) => {
            const pVers = [...new Set(items.map((i) => i.release?.version).filter(Boolean))].map((v) => `v${v}`).join(" / ");
            const isMatch = userPlatform && platform.id === userPlatform;
            return `
              <div class="sb-platform-block">
                <div class="sb-platform-head">
                  <h3>${escapeHtml(t(platform.label, lang))} ${isMatch ? `<span class="sb-badge" style="margin-inline-start:8px;">✨ ${isAr ? "مناسبة لجهازك" : "For your device"}</span>` : ""}</h3>
                  <span class="sb-platform-ver">${escapeHtml(pVers || "—")}</span>
                </div>
                <div class="sb-editions-grid">
                  ${items.map(({ edition, release }) => {
                    const icon = platformIcon(edition.platform);
                    const btnPrefix = edition.platform === "android"
                      ? (isAr ? "تحميل للموبايل أندرويد" : "Download for Android")
                      : (isAr ? "تحميل للكمبيوتر ويندوز" : "Download for Windows");
                    return `
                      <article class="sb-ed-card ${edition.recommended || isMatch ? "is-rec" : ""}">
                        <div class="sb-ed-head">
                          ${edition.badge ? `<span class="sb-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                          <span class="sb-ver-chip">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                        </div>
                        <h4>${icon} ${escapeHtml(t(edition.name, lang))}</h4>
                        <p class="sb-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                        ${release ? `
                          <div class="sb-ed-meta">
                            <span>${escapeHtml(release.fileSizeLabel)}</span>
                            <span>${escapeHtml(release.releaseDate)}</span>
                          </div>
                          <div class="sb-ed-foot">
                            <a class="sb-btn ${edition.recommended ? "sb-btn-cyan" : "sb-btn-ghost"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                              ${icon} ${escapeHtml(btnPrefix)} (${escapeHtml(release.fileSizeLabel)})
                            </a>
                            ${renderVerifyDetails(release.sha256, lang, { fileName: release.fileName, releaseDate: release.releaseDate })}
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

        <section id="gallery" class="sb-section">
          <div class="sb-section-head">
            <div>
              <h2>${isAr ? "صور الكمبيوتر والموبايل" : "Desktop & Mobile Gallery"}</h2>
              <p>${isAr ? "تصفح صور الوضع واللغة الحالية أو شاهد كل لقطات الموبايل والكمبيوتر." : "Browse your active theme & language or explore all mobile & desktop visuals."}</p>
            </div>
            <div class="sb-filter-pills" role="tablist">
              <button type="button" class="sb-filter-btn ${galleryMode === "match" ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الوضع الحالي" : "Current"}</button>
              <button type="button" class="sb-filter-btn ${galleryMode === "mobile" ? "is-active" : ""}" data-gallery-mode="mobile">📱 ${isAr ? "الموبايل" : "Mobile"}</button>
              <button type="button" class="sb-filter-btn ${galleryMode === "desktop" ? "is-active" : ""}" data-gallery-mode="desktop">🖥️ ${isAr ? "الكمبيوتر" : "Desktop"}</button>
              <button type="button" class="sb-filter-btn ${galleryMode === "all" ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "الكل" : "All"}</button>
            </div>
          </div>
          <div class="sb-gallery-grid">
            ${visibleShots.map((s, idx) => `
              <button type="button" class="sb-shot-card" data-shot-idx="${idx}">
                ${s.group === "mobile"
                  ? renderMobilePromoFrame({
                      src: s.src,
                      alt: s.alt,
                      badge: `📱 ${s.theme === "light" ? "Frost Light" : "Dark"} · ${s.lang === "en" ? "EN" : "عربي"}`,
                      aspectClass: "sb-stage-aspect",
                      loading: "lazy",
                      fetchPriority: "low",
                    })
                  : renderDeviceFrame({
                      title: `Space Browser · ${s.theme === "light" ? "Frost Light" : "Dark"} · ${s.lang === "en" ? "EN" : "عربي"}`,
                      badge: "Windows",
                      src: s.src,
                      alt: s.alt,
                      aspectClass: "sb-stage-aspect",
                      loading: "lazy",
                      fetchPriority: "low",
                    })}
                <span class="sb-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="sb-section">
          <div class="sb-section-head">
            <div><h2>${isAr ? "هيفيدك في إيه كل يوم؟" : "How It Makes Every Day Better"}</h2></div>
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
            <div><h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2></div>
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
            <div><h2>${isAr ? "أسئلة تهمك قبل التحميل" : "Helpful Questions"}</h2></div>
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
              <summary>${isAr ? "الإصدارات الأقدم" : "Older Releases"} (${archived.length})</summary>
              <div class="sb-table-wrap">
                <table class="sb-table">
                  <thead>
                    <tr>
                      <th>${isAr ? "الإصدار" : "Version"}</th>
                      <th>${isAr ? "الجهاز" : "Device"}</th>
                      <th>${isAr ? "التاريخ" : "Date"}</th>
                      <th>${isAr ? "الحجم" : "Size"}</th>
                      <th>${isAr ? "رابط" : "Link"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${archived.map((r) => `
                      <tr>
                        <td class="mono">v${escapeHtml(r.version)}</td>
                        <td>${platformIcon(r.platform)} ${escapeHtml(r.platform === "android" ? (isAr ? "أندرويد" : "Android") : (isAr ? "ويندوز" : "Windows"))}</td>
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
            <div><h2>${isAr ? "تطبيقات تانية هتعجبك" : "More Helpful DMM Apps"}</h2></div>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    root.querySelectorAll("[data-hero-dev]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        previewDevice = btn.getAttribute("data-hero-dev");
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
    const heroPreview = root.querySelector("#sbHeroPreview");
    if (heroPreview) {
      const openAll = () => {
        const allLb = allShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, allShots.findIndex((s) => s.src === activeHeroSrc));
        openLightbox(allLb, start);
      };
      heroPreview.addEventListener("click", openAll);
      heroPreview.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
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
