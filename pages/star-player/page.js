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

const PRODUCT_ID = "star-player";

async function boot() {
  const root = document.getElementById("star-root");
  let bundle, eco;
  try {
    [, bundle, eco] = await Promise.all([
      initShell({ activeProductId: PRODUCT_ID }),
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Star Player data.</div></div>`;
    return;
  }

  let { product, releases } = bundle;
  const userPlatform = detectUserPlatform();
  let previewDevice = isMobileViewport() ? "mobile" : "desktop";
  let activeGalleryGroup = isMobileViewport() ? "mobile" : "desktop";

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
    const shots = product.assets.screenshots || [];
    const desktopSrc = getHeroImageForContext(product, theme, lang);
    const mobilePromoSrc = getMobilePromoForContext(product, theme, lang);
    const mobileScreenSrc = getMobileScreenForContext(product, theme, lang);
    const latestVer = groups.flatMap((g) => g.items).find((i) => i.release)?.release?.version || "—";
    const modeTitle = `${theme === "light" ? "Light" : "Dark"} · ${isAr ? "عربي" : "EN"}`;
    const activeHeroSrc = previewDevice === "mobile" ? mobilePromoSrc : desktopSrc;

    // Sort current theme & lang matches first in both desktop & mobile gallery tabs
    const prioritized = getScreenshotsForContext(product, theme, lang, { includeAll: true });
    let tabShots = prioritized.filter((s) => s.group === activeGalleryGroup);
    if (tabShots.length === 0) tabShots = shots.filter((s) => s.group === activeGalleryGroup);

    const galleryTabs = [
      { id: "mobile", label: isAr ? "📱 الموبايل والتلفاز" : "📱 Mobile & TV" },
      { id: "desktop", label: isAr ? "🖥️ الكمبيوتر (ويندوز)" : "🖥️ Windows PC" },
      { id: "android-ui", label: isAr ? "شاشات التلفاز والسيارة" : "TV & Car Views" },
    ];

    root.innerHTML = `
      <div class="container">
        <nav class="sp-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="sp-hero">
          <div class="sp-hero-grid">
            <div>
              <div class="sp-identity">
                <img class="sp-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(product.name)} Logo" width="68" height="68" loading="eager" decoding="async" />
                <div>
                  <span class="sp-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="sp-subtitle">${escapeHtml(t(product.longDescription, lang))}</p>
              <ul class="sp-bullet-list">
                ${(product.highlights || []).map((h) => `<li>${escapeHtml(t(h, lang))}</li>`).join("")}
              </ul>
              <div class="sp-cta-group">
                <a class="sp-btn sp-btn-gold" href="#downloads">${isAr ? "اختار نسختك وحمّل" : "Choose Your Edition"}</a>
                <a class="sp-btn sp-btn-outline" href="#gallery">${isAr ? "شاهد صور البرنامج" : "Screenshots"}</a>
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
                <div class="sp-hero-stage" id="spHeroStage" role="button" tabindex="0">
                  ${renderMobilePromoFrame({
                    src: mobilePromoSrc,
                    mobileScreenSrc,
                    alt: `Star Player mobile promo ${theme} ${lang}`,
                    badge: `📱 ${isAr ? "أندرويد" : "Android"} · v${latestVer}`,
                  })}
                </div>
              ` : desktopSrc ? `
                <div class="sp-hero-stage" id="spHeroStage" role="button" tabindex="0" style="padding-bottom:14px;">
                  ${renderDualDeviceFrame({
                    title: `Star Player — ${modeTitle}`,
                    badge: `v${latestVer}`,
                    desktopSrc,
                    mobileScreenSrc,
                    alt: `Star Player ${theme} ${lang} preview`,
                    phoneAlt: `Star Player Android preview`,
                    aspectClass: "sp-stage-aspect",
                    phoneClickAttr: `data-hero-dev="mobile"`,
                    phoneHint: isAr ? "اعرض صور الموبايل" : "Switch to Mobile view",
                  })}
                </div>` : ""}
            </div>
          </div>
        </section>

        <section id="downloads" class="sp-section">
          <div class="sp-section-head">
            <div>
              <h2>${isAr ? "اختر النسخة المناسبة لجهازك" : "Pick the Right Download for Your Device"}</h2>
              <p>${isAr ? "نسخ الكمبيوتر (ويندوز) 🖥️ منفصلة تماماً عن نسخ الموبايل والتلفاز (أندرويد) 📱 — اختار المناسب لجهازك بسهولة." : "Windows PC 🖥️ builds are clearly separated from Android Phone & TV 📱 builds — pick the right fit below."}</p>
            </div>
          </div>

          ${groups.map(({ platform, items }) => {
            const isMatch = userPlatform && platform.id === userPlatform;
            return `
              <div class="sp-platform-group">
                <div class="sp-platform-header">
                  <h3>${escapeHtml(t(platform.label, lang))} ${isMatch ? `<span class="sp-ed-badge" style="margin-inline-start:8px;">✨ ${isAr ? "مناسبة لجهازك" : "For your device"}</span>` : ""}</h3>
                  <span>${escapeHtml(t(platform.requirements, lang))}</span>
                </div>
                <div class="sp-editions-grid">
                  ${items.map(({ edition, release }) => {
                    const icon = platformIcon(edition.platform);
                    const btnPrefix = edition.platform === "android"
                      ? (isAr ? "تحميل للموبايل أو الشاشة" : "Download for Android / TV")
                      : (isAr ? "تحميل للكمبيوتر ويندوز" : "Download for Windows");
                    return `
                      <article class="sp-edition-card ${edition.recommended || isMatch ? "is-rec" : ""}">
                        <div class="sp-ed-top">
                          ${edition.badge ? `<span class="sp-ed-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                          <span class="sp-ver-tag">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                        </div>
                        <h4>${icon} ${escapeHtml(t(edition.name, lang))}</h4>
                        <p class="sp-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                        ${release ? `
                          <div class="sp-ed-meta">
                            <span>${escapeHtml(release.fileSizeLabel)}</span>
                            <span>${escapeHtml(release.releaseDate)}</span>
                          </div>
                          <div class="sp-ed-actions">
                            <a class="sp-btn ${edition.recommended ? "sp-btn-gold" : "sp-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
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

        <section id="gallery" class="sp-section">
          <div class="sp-section-head">
            <div>
              <h2>${isAr ? "صور الموبايل والكمبيوتر والتلفاز" : "Mobile, Desktop & TV Gallery"}</h2>
              <p>${isAr ? "الأولوية للقطات المطابقة للوضع (فاتح/داكن) واللغة الحالية — واضغط على أي صورة للتكبير." : "Matching theme & language shots appear first — tap any screenshot to enlarge."}</p>
            </div>
          </div>
          <div class="sp-tabs" role="tablist">
            ${galleryTabs.map((tab) => `
              <button type="button" class="sp-tab-btn ${activeGalleryGroup === tab.id ? "is-active" : ""}" data-tab="${tab.id}" role="tab" aria-selected="${activeGalleryGroup === tab.id}">${escapeHtml(tab.label)}</button>
            `).join("")}
          </div>
          <div class="sp-gallery-grid">
            ${tabShots.map((s, idx) => `
              <button type="button" class="sp-shot-btn" data-shot-idx="${idx}">
                ${s.platform === "android"
                  ? renderMobilePromoFrame({
                      src: s.src,
                      alt: s.alt,
                      badge: `📱 ${s.theme === "light" ? "Light" : "Dark"}${s.lang && s.lang !== "any" ? ` · ${s.lang === "en" ? "EN" : "عربي"}` : ""}`,
                      aspectClass: "sp-shot-thumb-aspect",
                      loading: "lazy",
                      fetchPriority: "low",
                    })
                  : renderDeviceFrame({
                      title: `Star Player · ${s.theme === "light" ? "Light" : "Dark"}${s.lang && s.lang !== "any" ? ` · ${s.lang === "en" ? "EN" : "عربي"}` : ""}`,
                      badge: "Windows",
                      src: s.src,
                      alt: s.alt,
                      aspectClass: "sp-shot-thumb-aspect",
                      loading: "lazy",
                      fetchPriority: "low",
                    })}
                <span class="sp-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "ليه الناس بتحب Star Player؟" : "Why People Love Star Player"}</h2></div>
          </div>
          <div class="sp-features-grid">
            ${(product.features || []).map((f) => `
              <article class="sp-feat-card">
                <div class="sp-feat-icon" aria-hidden="true">${escapeHtml(f.icon || "•")}</div>
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2></div>
          </div>
          <div class="sp-guide-grid">
            ${(product.guideSteps || []).map((st, i) => `
              <article class="sp-step">
                <div class="sp-step-n">0${i + 1}</div>
                <h3>${escapeHtml(t(st.title, lang))}</h3>
                <p>${escapeHtml(t(st.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "أسئلة تهمك قبل التحميل" : "Helpful Questions"}</h2></div>
          </div>
          <div class="sp-faq-list">
            ${(product.faqs || []).map((fq, idx) => `
              <details class="sp-faq-item" ${idx === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        ${archived.length > 0 ? `
          <section class="sp-section">
            <details class="sp-history-box">
              <summary>${isAr ? "الإصدارات الأقدم" : "Older Releases"} (${archived.length})</summary>
              <div class="sp-table-wrap">
                <table class="sp-history-table">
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

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "تطبيقات أخرى من منظومة DMM" : "More Apps from DMM"}</h2></div>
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

    root.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGalleryGroup = btn.dataset.tab;
        render();
      });
    });

    const lbItems = tabShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(lbItems, Number(btn.dataset.shotIdx)));
    });

    const stage = root.querySelector("#spHeroStage");
    if (stage) {
      const openAll = () => {
        const allLb = shots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, shots.findIndex((s) => s.src === activeHeroSrc));
        openLightbox(allLb, start);
      };
      stage.addEventListener("click", openAll);
      stage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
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
