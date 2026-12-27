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

const PRODUCT_ID = "pdf-planet";

async function boot() {
  const root = document.getElementById("pdf-root");
  let bundle, eco;
  try {
    [, bundle, eco] = await Promise.all([
      initShell({ activeProductId: PRODUCT_ID }),
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load PDF Planet data.</div></div>`;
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
    const benefits = product.quickBenefits || [];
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

    const latestVer = groups.flatMap((g) => g.items).find((i) => i.release)?.release?.version || "—";
    const modeTitle = `${theme === "light" ? "Light" : "Dark"} · ${isAr ? "عربي" : "EN"}`;
    const activeHeroSrc = previewDevice === "mobile" ? mobilePromoSrc : desktopSrc;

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
                <img class="pp-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(product.name)} Logo" width="68" height="68" loading="eager" decoding="async" />
                <div>
                  <span class="pp-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <h1>${escapeHtml(product.name)}</h1>
                    ${latestVer !== "—" ? `<span class="pp-ed-badge mono" dir="ltr">v${escapeHtml(latestVer)}</span>` : ""}
                  </div>
                </div>
              </div>
              <p class="pp-lead">${escapeHtml(t(product.longDescription, lang))}</p>
              <div class="pp-guarantees">
                <span class="pp-tag">${isAr ? "يعمل بالكامل بدون إنترنت" : "Works Fully Offline"}</span>
                <span class="pp-tag is-warm">${isAr ? "مجاني بدون اشتراكات" : "Free — No Subscription"}</span>
                <span class="pp-tag">${isAr ? "عربي وإنجليزي" : "Arabic & English"}</span>
              </div>
              <div class="pp-cta-row">
                <a class="pp-btn pp-btn-emerald" href="#downloads">${isAr ? "اختار نسختك وحمّل" : "Choose Your Edition"}</a>
                <a class="pp-btn pp-btn-outline" href="#gallery">${isAr ? "شاهد صور البرنامج" : "View Screenshots"}</a>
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
                <div class="pp-hero-stage" id="ppHeroStage" role="button" tabindex="0">
                  ${renderMobilePromoFrame({
                    src: mobilePromoSrc,
                    mobileScreenSrc,
                    alt: `PDF Planet mobile promo ${theme} ${lang}`,
                    badge: `📱 ${isAr ? "أندرويد" : "Android"} · v${latestVer}`,
                    aspectClass: "pp-stage-aspect",
                  })}
                </div>
              ` : desktopSrc ? `
                <div class="pp-hero-stage" id="ppHeroStage" role="button" tabindex="0" style="padding-bottom:14px;">
                  ${renderDualDeviceFrame({
                    title: `PDF Planet — ${modeTitle}`,
                    badge: `v${latestVer}`,
                    desktopSrc,
                    mobileScreenSrc,
                    alt: `PDF Planet ${theme} ${lang} interface`,
                    phoneAlt: `PDF Planet Android preview`,
                    aspectClass: "pp-stage-aspect",
                    phoneClickAttr: `data-hero-dev="mobile"`,
                    phoneHint: isAr ? "اعرض صور الموبايل" : "Switch to Mobile view",
                  })}
                </div>` : ""}
            </div>
          </div>
        </section>

        ${benefits.length ? `
          <section class="pp-section">
            <div class="pp-engines-grid">
              ${benefits.map((b) => `
                <article class="pp-engine-card">
                  <div style="font-size:24px;margin-bottom:8px;" aria-hidden="true">${escapeHtml(b.icon)}</div>
                  <strong style="font-family:inherit;direction:inherit;">${escapeHtml(t(b.title, lang))}</strong>
                  <span>${escapeHtml(t(b.description, lang))}</span>
                </article>
              `).join("")}
            </div>
          </section>` : ""}

        <section id="downloads" class="pp-section">
          <div class="pp-section-head">
            <div>
              <h2>${isAr ? "اختر النسخة المناسبة لجهازك" : "Pick the Right Download for Your Device"}</h2>
              <p>${isAr ? "نسخ الكمبيوتر (ويندوز) 🖥️ للابتوب والكمبيوتر — ونسخة أندرويد 📱 للموبايل والتابلت." : "Windows PC 🖥️ for laptops & desktops — Android 📱 for phones & tablets."}</p>
            </div>
          </div>

          ${groups.map(({ platform, items }) => {
            const isMatch = userPlatform && platform.id === userPlatform;
            return `
              <div class="pp-platform-block">
                <div class="pp-platform-head">
                  <h3>${escapeHtml(t(platform.label, lang))} ${isMatch ? `<span class="pp-ed-badge" style="margin-inline-start:8px;">✨ ${isAr ? "مناسبة لجهازك الحالي" : "For your device"}</span>` : ""}</h3>
                  <span>${escapeHtml(t(platform.requirements, lang))}</span>
                </div>
                <div class="pp-editions-grid">
                  ${items.map(({ edition, release }) => {
                    const icon = platformIcon(edition.platform);
                    const btnPrefix = edition.platform === "android"
                      ? (isAr ? "تحميل للموبايل أندرويد" : "Download for Android")
                      : (isAr ? "تحميل للكمبيوتر ويندوز" : "Download for Windows");
                    return `
                      <article class="pp-ed-card ${edition.recommended || isMatch ? "is-rec" : ""}">
                        <div class="pp-ed-top">
                          ${edition.badge ? `<span class="pp-ed-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                          <span class="pp-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                        </div>
                        <h4>${icon} ${escapeHtml(t(edition.name, lang))}</h4>
                        <p class="pp-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                        ${release ? `
                          <div class="pp-ed-meta">
                            <span>${escapeHtml(release.fileSizeLabel)}</span>
                            <span>${escapeHtml(release.releaseDate)}</span>
                          </div>
                          <div class="pp-ed-foot">
                            <a class="pp-btn ${edition.recommended ? "pp-btn-emerald" : "pp-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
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

        <section id="gallery" class="pp-section">
          <div class="pp-section-head">
            <div>
              <h2>${isAr ? "صور الكمبيوتر والموبايل" : "Desktop & Mobile Gallery"}</h2>
              <p>${isAr ? "تصفح صور الوضع واللغة الحالية أو شاهد كل لقطات الموبايل والكمبيوتر." : "Browse your active theme & language or explore all mobile & desktop visuals."}</p>
            </div>
            <div class="pp-filter-pills" role="tablist">
              <button type="button" class="pp-filter-btn ${galleryMode === "match" ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الوضع الحالي" : "Current"}</button>
              <button type="button" class="pp-filter-btn ${galleryMode === "mobile" ? "is-active" : ""}" data-gallery-mode="mobile">📱 ${isAr ? "الموبايل" : "Mobile"}</button>
              <button type="button" class="pp-filter-btn ${galleryMode === "desktop" ? "is-active" : ""}" data-gallery-mode="desktop">🖥️ ${isAr ? "الكمبيوتر" : "Desktop"}</button>
              <button type="button" class="pp-filter-btn ${galleryMode === "all" ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "الكل" : "All"}</button>
            </div>
          </div>
          <div class="pp-gallery-grid">
            ${visibleShots.map((s, idx) => `
              <button type="button" class="pp-shot-btn" data-shot-idx="${idx}">
                ${s.group === "mobile"
                  ? renderMobilePromoFrame({
                      src: s.src,
                      alt: s.alt,
                      badge: `📱 ${s.theme === "light" ? "Light" : "Dark"} · ${s.lang === "en" ? "EN" : "عربي"}`,
                      aspectClass: "pp-stage-aspect",
                      loading: "lazy",
                      fetchPriority: "low",
                    })
                  : renderDeviceFrame({
                      title: `PDF Planet · ${s.theme === "light" ? "Light" : "Dark"} · ${s.lang === "en" ? "EN" : "عربي"}`,
                      badge: "Windows",
                      src: s.src,
                      alt: s.alt,
                      aspectClass: "pp-stage-aspect",
                      loading: "lazy",
                      fetchPriority: "low",
                    })}
                <span class="pp-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section id="capabilities" class="pp-section">
          <div class="pp-section-head">
            <div><h2>${isAr ? "إزاي PDF Planet بيساعدك في يومك؟" : "How PDF Planet Helps Every Day"}</h2></div>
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
            <div><h2>${isAr ? "أسئلة تهمك قبل التحميل" : "Helpful Questions"}</h2></div>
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
              <summary>${isAr ? "الإصدارات الأقدم" : "Older Releases"} (${archived.length})</summary>
              <div class="pp-table-wrap">
                <table class="pp-table">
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

        <section class="pp-section">
          <div class="pp-section-head">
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
    const heroStage = root.querySelector("#ppHeroStage");
    if (heroStage) {
      const openAll = () => {
        const allLb = allShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, allShots.findIndex((s) => s.src === activeHeroSrc));
        openLightbox(allLb, start);
      };
      heroStage.addEventListener("click", openAll);
      heroStage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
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
