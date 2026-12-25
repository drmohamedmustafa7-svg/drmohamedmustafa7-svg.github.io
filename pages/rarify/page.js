import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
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
} from "../../shared/shell.js";
import {
  loadProductBundle,
  loadActiveEcosystemBundles,
  t,
  escapeHtml,
  getLatestReleasesByPlatform,
  getHeroImageForContext,
  getMobilePromoForContext,
  getMobileScreenForContext,
  getScreenshotsForContext,
} from "../../shared/data-loader.js";

const PRODUCT_ID = "rarify";
const ASSET_REV = "20261225-3";
const bust = (url) => (url ? `${url}${url.includes("?") ? "&" : "?"}v=${ASSET_REV}` : "");

async function boot() {
  const root = document.getElementById("rarify-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Rarify data.</div></div>`;
    return;
  }

  const { product, releases } = bundle;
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
    const highlights = product.highlights || [];
    const badges = product.badges || [];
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
    const modeTitle = theme === "light" ? "Light" : "Dark";
    const activeHeroSrc = previewDevice === "mobile" ? mobilePromoSrc : desktopSrc;

    root.innerHTML = `
      <div class="container">
        <nav class="rf-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="rf-hero">
          <div class="rf-hero-grid">
            <div>
              <div class="rf-identity">
                <img class="rf-logo" src="${escapeHtml(bust(product.assets.logo))}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="rf-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="rf-lead">${escapeHtml(t(product.longDescription, lang))}</p>
              <div class="rf-badges">
                ${badges.map((b, i) => `<span class="rf-tag ${i % 2 === 1 ? "is-mint" : ""}">${escapeHtml(t(b, lang))}</span>`).join("")}
              </div>
              <div class="rf-cta-row">
                <a class="rf-btn rf-btn-primary" href="#downloads">${isAr ? "اختر نسختك وحمّل" : "Choose Your Edition"}</a>
                <a class="rf-btn rf-btn-outline" href="#gallery">${isAr ? "شاهد صور البرنامج" : "View Screenshots"}</a>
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
                <div class="rf-hero-stage rf-mobile-stage" id="rfHeroStage" role="button" tabindex="0">
                  ${renderMobilePromoFrame({
                    src: bust(mobilePromoSrc),
                    alt: `Rarify Android interface ${theme}`,
                    badge: `📱 ${isAr ? "أندرويد" : "Android"} · v${latestVer}`,
                    aspectClass: "rf-stage-aspect",
                  })}
                </div>
              ` : desktopSrc ? `
                <div class="rf-hero-stage" id="rfHeroStage" role="button" tabindex="0" style="padding-bottom:14px;">
                  ${renderDualDeviceFrame({
                    title: `Rarify — ${modeTitle}`,
                    badge: `v${latestVer}`,
                    desktopSrc: bust(desktopSrc),
                    mobileScreenSrc: bust(mobileScreenSrc),
                    alt: `Rarify desktop ${theme} interface`,
                    phoneAlt: `Rarify Android preview`,
                    aspectClass: "rf-stage-aspect",
                    phoneClickAttr: `data-hero-dev="mobile"`,
                    phoneHint: isAr ? "اعرض صور الموبايل" : "Switch to Mobile view",
                  })}
                </div>` : ""}
            </div>
          </div>

          ${highlights.length ? `
            <div class="rf-highlights">
              ${highlights.map((h) => `<div class="rf-highlight-pill">✓ ${escapeHtml(t(h, lang))}</div>`).join("")}
            </div>` : ""}
        </section>

        ${benefits.length ? `
          <section class="rf-section">
            <div class="rf-benefits-grid">
              ${benefits.map((b) => `
                <article class="rf-benefit-card">
                  <div class="rf-benefit-icon" aria-hidden="true">${escapeHtml(b.icon)}</div>
                  <strong>${escapeHtml(t(b.title, lang))}</strong>
                  <span>${escapeHtml(t(b.description, lang))}</span>
                </article>
              `).join("")}
            </div>
          </section>` : ""}

        <section id="downloads" class="rf-section">
          <div class="rf-section-head">
            <div>
              <h2>${isAr ? "اختر النسخة المناسبة لجهازك" : "Pick the Right Download for Your Device"}</h2>
              <p>${isAr ? "نسخ الكمبيوتر (ويندوز) 🖥️ للابتوب والكمبيوتر فقط — ولو فاتح من الموبايل اختار قسم أندرويد 📱." : "Windows PC 🖥️ builds are for laptops and desktops only — choose Android 📱 for phones."}</p>
            </div>
          </div>

          ${groups.map(({ platform, items }) => {
            const isMatch = userPlatform && platform.id === userPlatform;
            return `
              <div class="rf-platform-block">
                <div class="rf-platform-head">
                  <h3>${escapeHtml(t(platform.label, lang))} ${isMatch ? `<span class="rf-ed-badge" style="margin-inline-start:8px;">✨ ${isAr ? "مناسبة لجهازك الحالي" : "For your device"}</span>` : ""}</h3>
                  <span>${escapeHtml(t(platform.requirements, lang))}</span>
                </div>
                <div class="rf-editions-grid">
                  ${items.map(({ edition, release }) => {
                    const icon = platformIcon(edition.platform);
                    const btnPrefix = edition.platform === "android"
                      ? (isAr ? "تحميل للموبايل أندرويد" : "Download for Android")
                      : (isAr ? "تحميل للكمبيوتر ويندوز" : "Download for Windows");
                    return `
                      <article class="rf-ed-card ${edition.recommended || isMatch ? "is-rec" : ""}">
                        <div class="rf-ed-top">
                          ${edition.badge ? `<span class="rf-ed-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                          <span class="rf-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                        </div>
                        <h4>${icon} ${escapeHtml(t(edition.name, lang))}</h4>
                        <p class="rf-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                        ${release ? `
                          <div class="rf-ed-meta">
                            <span>${escapeHtml(release.fileSizeLabel)}</span>
                            <span>${escapeHtml(release.releaseDate)}</span>
                          </div>
                          <div class="rf-ed-foot">
                            <a class="rf-btn ${edition.recommended ? "rf-btn-primary" : "rf-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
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

        <section id="gallery" class="rf-section">
          <div class="rf-section-head">
            <div>
              <h2>${isAr ? "صور حقيقية من الكمبيوتر والموبايل" : "Real Desktop & Mobile Screenshots"}</h2>
              <p>${isAr ? "لقطات مباشرة من محرك Rarify الفعلي — اختر الوضع الحالي أو اعرض كل صور الكمبيوتر والموبايل." : "Captured straight from the real Rarify engine — switch filters or click any shot to zoom in."}</p>
            </div>
            <div class="rf-filter-pills" role="tablist">
              <button type="button" class="rf-filter-btn ${galleryMode === "match" ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الوضع الحالي" : "Current"}</button>
              <button type="button" class="rf-filter-btn ${galleryMode === "mobile" ? "is-active" : ""}" data-gallery-mode="mobile">📱 ${isAr ? "الموبايل" : "Mobile"}</button>
              <button type="button" class="rf-filter-btn ${galleryMode === "desktop" ? "is-active" : ""}" data-gallery-mode="desktop">🖥️ ${isAr ? "الكمبيوتر" : "Desktop"}</button>
              <button type="button" class="rf-filter-btn ${galleryMode === "all" ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "الكل" : "All"}</button>
            </div>
          </div>
          <div class="rf-gallery-grid">
            ${visibleShots.map((s, idx) => {
              const isPromo = s.group === "mobile" || s.src.includes("-promo-");
              const devLabel = s.group === "mobile"
                ? (isAr ? "📱 أندرويد" : "📱 Android")
                : (isAr ? "🖥️ ويندوز" : "🖥️ Windows");
              const themeLabel = s.theme === "light" ? (isAr ? "فاتح" : "Light") : (isAr ? "داكن" : "Dark");
              return `
              <button type="button" class="rf-shot-btn ${isPromo ? "rf-mobile-stage" : ""}" data-shot-idx="${idx}">
                ${isPromo
                  ? renderMobilePromoFrame({
                      src: bust(s.src),
                      alt: s.alt,
                      badge: `${devLabel} · ${themeLabel}`,
                      aspectClass: "rf-stage-aspect",
                    })
                  : renderDeviceFrame({
                      title: `Rarify · ${themeLabel}`,
                      badge: isAr ? "ويندوز" : "Windows",
                      src: bust(s.src),
                      alt: s.alt,
                      aspectClass: "rf-stage-aspect",
                    })}
                <span class="rf-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `;
            }).join("")}
          </div>
        </section>

        <section id="capabilities" class="rf-section">
          <div class="rf-section-head">
            <div><h2>${isAr ? "أهم مميزات Rarify" : "Key Capabilities"}</h2></div>
          </div>
          <div class="rf-cap-grid">
            ${(product.features || []).map((f) => `
              <article class="rf-cap-card">
                ${f.tag ? `<span class="rf-cap-tag">${escapeHtml(t(f.tag, lang))}</span>` : ""}
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="rf-section">
          <div class="rf-section-head">
            <div><h2>${isAr ? "أسئلة شائعة قبل التحميل" : "Frequently Asked Questions"}</h2></div>
          </div>
          <div class="rf-faq-list">
            ${(product.faqs || []).map((fq, i) => `
              <details class="rf-faq-item" ${i === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        ${archived.length > 0 ? `
          <section class="rf-section">
            <details class="rf-history">
              <summary>${isAr ? "الإصدارات الأقدم" : "Older Releases"} (${archived.length})</summary>
              <div class="rf-table-wrap">
                <table class="rf-table">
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
                        <td>${platformIcon(r.platform)} ${escapeHtml(r.platform)}</td>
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

        <section class="rf-section">
          <div class="rf-section-head">
            <div><h2>${isAr ? "برامج تانية من منظومة DMM" : "More DMM Ecosystem Apps"}</h2></div>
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

    const lbItems = visibleShots.map((s) => ({ src: bust(s.src), alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(lbItems, Number(btn.dataset.shotIdx)));
    });
    const heroStage = root.querySelector("#rfHeroStage");
    if (heroStage) {
      const openAll = () => {
        const allLb = allShots.map((s) => ({ src: bust(s.src), alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, allShots.findIndex((s) => s.src === activeHeroSrc));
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
