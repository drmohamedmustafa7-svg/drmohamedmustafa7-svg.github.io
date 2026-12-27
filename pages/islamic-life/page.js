import {
  initShell,
  getLang,
  getTheme,
  onLangChange,
  onThemeChange,
  platformIcon,
  bindCopyButtons,
  openLightbox,
  renderVerifyDetails,
  renderRelatedProductsHtml,
} from "../../shared/shell.js?v=3";
import {
  loadProductBundle,
  loadActiveEcosystemBundles,
  t,
  escapeHtml,
  getLatestReleasesByPlatform,
  getHeroImageForContext,
} from "../../shared/data-loader.js?v=3";

const PRODUCT_ID = "islamic-life";

function formatEditionShort(r, isAr) {
  const ed = r.edition || "";
  if (ed.includes("universal")) return isAr ? "أندرويد — شاملة" : "Android — Universal";
  if (ed.includes("arm64")) return isAr ? "أندرويد — حديثة" : "Android — Modern";
  return isAr ? "أندرويد — APK" : "Android — APK";
}

async function boot() {
  const root = document.getElementById("islamic-life-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">تعذّر تحميل بيانات تطبيق موصول.</div></div>`;
    return;
  }

  const { product, releases } = bundle;
  let galleryTab = "all"; // "all" | "promo" | "mobile"

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    const displayName = isAr ? "موصول" : "Mawsool";
    document.title = `${displayName} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const currentReleases = (releases.releases || []).filter((r) => r.status === "current");
    const archivedReleases = (releases.releases || []).filter((r) => r.status !== "current");
    const primaryItem = groups
      .flatMap((g) => g.items)
      .find((i) => i.edition.recommended && i.release);
    const latestVer = primaryItem?.release?.version || "1.6.0";
    const latestNote = primaryItem?.release?.changelog ? t(primaryItem.release.changelog, lang) : "";
    const latestDate = primaryItem?.release?.releaseDate || "";

    const heroImg = getHeroImageForContext(product, theme, lang);
    const benefits = product.quickBenefits || [];
    const highlights = product.highlights || [];
    const features = product.features || [];
    const allShots = (product.assets && product.assets.screenshots) || [];
    const steps = product.guideSteps || [];
    const faqs = product.faqs || [];
    const supportLinks = product.supportLinks || [];

    // Filter widescreen promo showcases matching active language (keep theme-agnostic showcases always visible)
    const promoShots = allShots.filter((s) => {
      if (s.group !== "promo") return false;
      if (s.lang === "any") return true;
      return s.lang === lang;
    });
    const mobileShots = allShots.filter((s) => s.group === "mobile");

    const showPromos = galleryTab === "all" || galleryTab === "promo";
    const showPhones = galleryTab === "all" || galleryTab === "mobile";

    const lightboxItems = [
      ...(showPromos ? promoShots : []),
      ...(showPhones ? mobileShots : []),
    ].map((s) => ({
      src: s.src,
      alt: s.alt || displayName,
      caption: t(s.caption, lang),
    }));

    const promoStartIdx = 0;
    const phoneStartIdx = showPromos ? promoShots.length : 0;

    root.innerHTML = `
      <div class="container">
        <nav class="il-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(displayName)}</span>
        </nav>

        <section class="il-hero">
          <div class="il-hero-grid">
            <div>
              <div class="il-identity">
                <img class="il-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(displayName)}" />
                <div>
                  <span class="il-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <div class="il-title-row">
                    <h1>${escapeHtml(displayName)}</h1>
                    <span class="il-hero-ver" dir="ltr">v${escapeHtml(latestVer)}</span>
                  </div>
                </div>
              </div>
              <p class="il-lead">${escapeHtml(t(product.longDescription, lang))}</p>
              <div class="il-badges">
                ${(product.badges || [])
                  .map(
                    (b, idx) =>
                      `<span class="il-badge ${idx === 0 ? "is-mobile" : idx === 1 ? "is-gold" : ""}">${idx === 0 ? "📱 " : ""}${escapeHtml(t(b, lang))}</span>`
                  )
                  .join("")}
              </div>
              <div class="il-cta-row">
                <a class="il-btn il-btn-primary" href="#downloads">
                  ${platformIcon("android")} ${isAr ? "تحميل للموبايل (أندرويد)" : "Download Android APK"} (v${escapeHtml(latestVer)})
                </a>
                <a class="il-btn il-btn-outline" href="#gallery">
                  ${isAr ? "معاينة الصور" : "View Gallery"}
                </a>
                <a class="il-btn il-btn-outline" href="#features">
                  ${isAr ? "المزايا" : "Features"}
                </a>
              </div>
            </div>

            <div class="il-hero-media-col">
              ${
                heroImg
                  ? `
                <button type="button" class="il-hero-stage" id="ilHeroStage" aria-label="${isAr ? "تكبير الصورة الدعائية" : "Zoom promo preview"}">
                  <img src="${escapeHtml(heroImg)}" alt="${escapeHtml(displayName)}" />
                  <span class="il-zoom-pill">🔍 ${isAr ? "تكبير" : "Zoom"}</span>
                </button>`
                  : `<img class="il-emblem-icon" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(displayName)}" />`
              }
              <div class="il-hero-strip">
                <span>📱 ${isAr ? "تطبيق هاتف أندرويد فقط" : "Android Phone Only"}</span>
                <span aria-hidden="true">·</span>
                <span>${isAr ? "بدون إنترنت وبدون إعلانات" : "Offline & Ad-Free"}</span>
              </div>
            </div>
          </div>

          ${
            highlights.length
              ? `
            <div class="il-highlights">
              ${highlights.map((h) => `<div class="il-highlight-pill">✓ ${escapeHtml(t(h, lang))}</div>`).join("")}
            </div>`
              : ""
          }
        </section>

        ${
          benefits.length
            ? `
          <section class="il-section">
            <div class="il-benefits-grid">
              ${benefits
                .map(
                  (b) => `
                <article class="il-benefit-card">
                  <span class="il-benefit-icon" aria-hidden="true">${escapeHtml(b.icon)}</span>
                  <h3>${escapeHtml(t(b.title, lang))}</h3>
                  <p>${escapeHtml(t(b.description, lang))}</p>
                </article>
              `
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        ${
          allShots.length
            ? `
          <section class="il-section" id="gallery">
            <div class="il-gallery-head">
              <div class="il-section-head" style="margin-bottom:0;">
                <h2>${isAr ? "بطاقات دعائية ولقطات من داخل التطبيق" : `Inside ${displayName} — Promos & Screens`}</h2>
                <p>${isAr ? "اضغط على أي صورة لعرضها بالحجم الكامل والتنقل بينها." : "Click any promo banner or phone screenshot to inspect it in full screen."}</p>
              </div>
              <div class="il-filter-row" role="tablist" aria-label="Gallery filter">
                <button type="button" class="il-filter-btn ${galleryTab === "all" ? "is-active" : ""}" data-gal-tab="all">${isAr ? "الكل" : "All"}</button>
                <button type="button" class="il-filter-btn ${galleryTab === "promo" ? "is-active" : ""}" data-gal-tab="promo">${isAr ? "بطاقات دعائية" : "Promo Banners"}</button>
                <button type="button" class="il-filter-btn ${galleryTab === "mobile" ? "is-active" : ""}" data-gal-tab="mobile">${isAr ? "شاشات التطبيق" : "App Screens"}</button>
              </div>
            </div>

            ${
              showPromos && promoShots.length
                ? `
              <div class="il-sub-label">${isAr ? "بطاقات دعائية جاهزة للمشاركة" : "Featured Promotional Banners"}</div>
              <div class="il-promo-grid">
                ${promoShots
                  .map(
                    (s, i) => `
                  <figure class="il-promo-card" data-lb-idx="${promoStartIdx + i}" role="button" tabindex="0">
                    <div class="il-promo-img-wrap">
                      <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt || displayName)}" loading="lazy" />
                      <span class="il-zoom-pill is-sm">🔍 ${isAr ? "تكبير" : "Zoom"}</span>
                    </div>
                    <figcaption class="il-shot-caption">${escapeHtml(t(s.caption, lang))}</figcaption>
                  </figure>
                `
                  )
                  .join("")}
              </div>`
                : ""
            }

            ${
              showPhones && mobileShots.length
                ? `
              <div class="il-sub-label" style="margin-top:${showPromos ? "30px" : "0"};">${isAr ? "لقطات حقيقية داخل الهاتف" : "Actual Android App Screens"}</div>
              <div class="il-phones-grid">
                ${mobileShots
                  .map(
                    (s, i) => `
                  <figure class="il-phone-card" data-lb-idx="${phoneStartIdx + i}" role="button" tabindex="0">
                    <div class="il-phone-stage">
                      <div class="il-phone-frame">
                        <span class="il-phone-cam" aria-hidden="true"></span>
                        <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt || displayName)}" loading="lazy" />
                      </div>
                    </div>
                    <figcaption class="il-shot-caption">${escapeHtml(t(s.caption, lang))}</figcaption>
                  </figure>
                `
                  )
                  .join("")}
              </div>`
                : ""
            }
          </section>`
            : ""
        }

        <section class="il-section" id="downloads">
          <div class="il-section-head">
            <h2>${isAr ? "التحميل الرسمي — للموبايل أندرويد فقط" : "Official Downloads — Android Phone Only"}</h2>
            <p>${isAr ? "ملفات APK رسمية لهواتف Android 7.0 أو أحدث مع بصمة تحقق SHA-256." : "Official APK packages for Android 7.0+ phones with verified SHA-256 checksums."}</p>
          </div>
          <div class="il-downloads-grid">
            ${groups
              .flatMap((g) => g.items.map((item) => ({ platform: g.platform, ...item })))
              .map(({ platform, edition, release }) => {
                if (!release) return "";
                const rec = Boolean(edition.recommended);
                return `
                  <article class="il-download-card ${rec ? "is-recommended" : ""}">
                    <div class="il-dl-top">
                      <h3>${platformIcon(platform.id)} ${escapeHtml(t(edition.name, lang))}</h3>
                      ${edition.badge ? `<span class="il-badge is-gold">${escapeHtml(t(edition.badge, lang))}</span>` : ""}
                    </div>
                    <p>${escapeHtml(t(edition.subtitle, lang))}</p>
                    <div class="il-dl-meta" dir="ltr">
                      <span>v${escapeHtml(release.version)}</span>
                      <span>${escapeHtml(release.fileSizeLabel)}</span>
                      <span>${escapeHtml(release.releaseDate)}</span>
                    </div>
                    <a class="il-btn ${rec ? "il-btn-gold" : "il-btn-primary"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer" style="width:100%;">
                      ${isAr ? "تحميل ملف APK" : "Download APK"} — ${escapeHtml(release.fileSizeLabel)}
                    </a>
                    ${renderVerifyDetails(release.sha256, lang, {
                      fileName: release.fileName,
                      releaseDate: release.releaseDate,
                    })}
                  </article>
                `;
              })
              .join("")}
          </div>

          ${
            latestNote
              ? `
            <div class="il-whats-new">
              <div class="il-whats-new-head">
                <span class="il-badge is-gold">✨ ${isAr ? `جديد الإصدار v${escapeHtml(latestVer)}` : `What's New in v${escapeHtml(latestVer)}`}</span>
                ${latestDate ? `<span class="il-whats-date mono" dir="ltr">${escapeHtml(latestDate)}</span>` : ""}
              </div>
              <p>${escapeHtml(latestNote)}</p>
            </div>`
              : ""
          }

          ${
            archivedReleases.length
              ? `
            <details class="il-archive-details">
              <summary>📦 ${isAr ? "عرض الإصدارات الأقدم" : "Show older releases"}</summary>
              <div class="il-archive-wrap">
                <table class="il-archive-table">
                  <thead>
                    <tr>
                      <th>${isAr ? "الإصدار" : "Version"}</th>
                      <th>${isAr ? "النسخة" : "Edition"}</th>
                      <th>${isAr ? "الحجم" : "Size"}</th>
                      <th>${isAr ? "التاريخ" : "Date"}</th>
                      <th>${isAr ? "رابط" : "Link"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${archivedReleases
                      .map(
                        (r) => `
                      <tr>
                        <td class="mono" dir="ltr">v${escapeHtml(r.version)}</td>
                        <td>${escapeHtml(formatEditionShort(r, isAr))}</td>
                        <td class="mono" dir="ltr">${escapeHtml(r.fileSizeLabel)}</td>
                        <td class="mono" dir="ltr">${escapeHtml(r.releaseDate)}</td>
                        <td><a href="${escapeHtml(r.downloadUrl)}" target="_blank" rel="noopener noreferrer">${isAr ? "تحميل" : "Download"}</a></td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </details>`
              : ""
          }

          <div class="il-notice-box">
            <strong>${isAr ? "ملاحظة حول الصوتيات والأنظمة المدعومة:" : "Audio Sources & Platform Note:"}</strong>
            ${
              isAr
                ? "مكتبة الـ 23 أذاناً نُقّيت ووُحّد مستواها الصوتي بصيغة OGG Vorbis من مصادر مفتوحة، مع دعم استيراد ملف صوتي خاص مستقل لكل صلاة. التطبيق مخصص حالياً لهواتف أندرويد (Android 7.0+)، وتُخطَّط نسخة الكمبيوتر لإصدار مستقبلي."
                : "All 23 bundled OGG Vorbis Adhans are loudness-normalized from open sources, with per-prayer custom local audio import supported. Currently dedicated to Android 7.0+ phones, with a Windows desktop edition planned for a future release."
            }
          </div>
          ${
            supportLinks.length
              ? `
            <div class="il-cta-row" style="margin-top:16px;">
              ${supportLinks
                .map(
                  (lk) =>
                    `<a class="il-btn il-btn-outline" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(lk.label, lang))}</a>`
                )
                .join("")}
            </div>`
              : ""
          }
        </section>

        <section class="il-section" id="features">
          <div class="il-section-head">
            <h2>${isAr ? "المزايا الأساسية" : "Core Features"}</h2>
            <p>${isAr ? "منظومة إسلامية شاملة تجمع التلاوة، البث المباشر، العبادات اليومية، وأدوات الحفظ والنسخ الاحتياطي." : "A comprehensive Islamic suite spanning Quran reading, live broadcasts, daily worship, memorization, and backups."}</p>
          </div>
          <div class="il-features-grid">
            ${features
              .map(
                (f) => `
              <article class="il-feature-card">
                ${f.tag ? `<span class="il-feature-tag">${escapeHtml(t(f.tag, lang))}</span>` : ""}
                <div><span class="il-feature-icon" aria-hidden="true">${escapeHtml(f.icon || "✨")}</span></div>
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </section>

        ${
          steps.length
            ? `
          <section class="il-section">
            <div class="il-section-head">
              <h2>${isAr ? "طريقة التثبيت والتحقق" : "Installation & Verification"}</h2>
            </div>
            <div class="il-steps-grid">
              ${steps
                .map(
                  (st, idx) => `
                <article class="il-step-card">
                  <span class="il-step-num">${idx + 1}</span>
                  <h3>${escapeHtml(t(st.title, lang))}</h3>
                  <p>${escapeHtml(t(st.description, lang))}</p>
                </article>
              `
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        ${
          faqs.length
            ? `
          <section class="il-section">
            <div class="il-section-head">
              <h2>${isAr ? "أسئلة شائعة" : "Frequently Asked Questions"}</h2>
            </div>
            <div class="il-faq-list">
              ${faqs
                .map(
                  (q) => `
                <details class="il-faq-item">
                  <summary>${escapeHtml(t(q.question, lang))}</summary>
                  <p>${escapeHtml(t(q.answer, lang))}</p>
                </details>
              `
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        <section class="il-section il-related-wrap">
          <div class="il-section-head">
            <h2>${isAr ? "تطبيقات أخرى من منظومة DMM" : "More Apps from DMM"}</h2>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    // Hero stage Lightbox trigger
    const heroBtn = root.querySelector("#ilHeroStage");
    if (heroBtn && heroImg) {
      const heroIndex = lightboxItems.findIndex((it) => it.src === heroImg);
      heroBtn.addEventListener("click", () => {
        if (heroIndex >= 0) openLightbox(lightboxItems, heroIndex);
        else openLightbox([{ src: heroImg, alt: displayName, caption: t(product.tagline, lang) }], 0);
      });
    }

    // Gallery filter tabs
    root.querySelectorAll("[data-gal-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        galleryTab = btn.getAttribute("data-gal-tab") || "all";
        render();
      });
    });

    // Gallery lightbox clicks & keyboard Enter/Space
    root.querySelectorAll("[data-lb-idx]").forEach((card) => {
      const open = () => {
        const idx = Number(card.getAttribute("data-lb-idx") || 0);
        openLightbox(lightboxItems, idx);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  render();
  onLangChange(render);
  onThemeChange(render);
}

boot();
