import {
  initShell,
  getLang,
  getTheme,
  onLangChange,
  onThemeChange,
  optImg,
  platformIcon,
  bindCopyButtons,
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
} from "../../shared/data-loader.js?v=11";

const PRODUCT_ID = "islamic-life";

async function boot() {
  const root = document.getElementById("islamic-life-root");
  let bundle, eco;
  try {
    [, bundle, eco] = await Promise.all([
      initShell({ activeProductId: PRODUCT_ID }),
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">تعذّر تحميل بيانات تطبيق موصول.</div></div>`;
    return;
  }

  let { product, releases } = bundle;

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    const displayName = "موصول";
    document.title = `${displayName} — ${isAr ? "نسخة الهاتف (أندرويد)" : "Android Mobile Edition"} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const primaryItem = groups
      .flatMap((g) => g.items)
      .find((i) => i.edition.recommended && i.release);
    const latestVer = primaryItem?.release?.version || "2.0.0";
    const heroImg = getHeroImageForContext(product, theme, lang);
    const benefits = product.quickBenefits || [];
    const features = product.features || [];
    const screenshots = (product.assets && product.assets.screenshots) || [];
    const steps = product.guideSteps || [];
    const faqs = product.faqs || [];
    const supportLinks = product.supportLinks || [];

    root.innerHTML = `
      <div class="container">
        <nav class="il-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${displayName} — ${isAr ? "نسخة الهاتف" : "Android Mobile"}</span>
        </nav>

        <section class="il-hero">
          <div class="il-hero-grid">
            <div>
              <div class="il-identity">
                <img class="il-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${displayName}" width="68" height="68" loading="eager" decoding="async" />
                <div>
                  <span class="il-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${displayName}</h1>
                </div>
              </div>
              <p class="il-lead">${escapeHtml(t(product.longDescription, lang))}</p>
              <div class="il-badges">
                ${(product.badges || [])
                  .map(
                    (b, idx) =>
                      `<span class="il-badge ${idx === 1 ? "is-gold" : ""}">${escapeHtml(t(b, lang))}</span>`
                  )
                  .join("")}
              </div>
              <div class="il-cta-row">
                <a class="il-btn il-btn-primary" href="#downloads">
                  ${platformIcon("android")} ${isAr ? "تحميل نسخة الهاتف (أندرويد)" : "Download Android Mobile"} (v${escapeHtml(latestVer)})
                </a>
                <a class="il-btn il-btn-outline" href="#gallery">
                  ${isAr ? "معاينة الصور" : "View Screenshots"}
                </a>
                <a class="il-btn il-btn-outline" href="#features">
                  ${isAr ? "استكشاف المزايا" : "Explore Features"}
                </a>
              </div>
            </div>

            <div class="il-emblem-card">
              ${
                heroImg
                  ? `<img class="il-hero-showcase" src="${escapeHtml(optImg(heroImg, "shot"))}" alt="${displayName}" loading="eager" decoding="async" fetchpriority="high" />`
                  : `<img class="il-emblem-icon" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${displayName}" loading="eager" decoding="async" />`
              }
              <div class="il-emblem-meta">
                <span class="il-emblem-ver">${isAr ? `نسخة الهاتف (أندرويد) · v${escapeHtml(latestVer)} · API 24–36` : `Android Mobile · v${escapeHtml(latestVer)} · API 24–36`}</span>
                <span>${isAr ? "تطبيق هاتف فقط (نسخة الكمبيوتر Windows مؤجلة)" : "Mobile only (Windows build pending)"}</span>
                <span>${isAr ? "30 ويدجت منزلي (4 بسيطة وشفافة) · 25 أذاناً نقياً · Cairo · قبلة الكعبة" : "30 Widgets (4 Simple) · 25 Clean Adhans · Cairo Font · Kaaba Qibla"}</span>
              </div>
            </div>
          </div>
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
                  <span class="il-benefit-icon">${escapeHtml(b.icon)}</span>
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
          screenshots.length
            ? `
          <section class="il-section" id="gallery">
            <div class="il-section-head">
              <h2>${isAr ? "جولة مصوّرة داخل تطبيق موصول" : "Inside موصول — Screenshots Showcase"}</h2>
              <p>${isAr ? "معاينة تصميمات موصول (الإصدار v1.6.0): أيقونة القبة والنبض الجديدة، 25 ويدجت منزلي و10 لوحات ألوان تنفيذية تلقائية التباين، 10 خطوط عربية، بوصلة قبلة برمز الكعبة، الوقت المنقضي بعد الأذان، مواقيت صلاة PDF سنوية RTL، ومفضلة موحّدة (★)." : "Preview of موصول v1.6.0: new Dome & Pulse icon, 25 home widgets & 10 executive auto-contrast palettes, 10 Arabic fonts, Kaaba Qibla compass, elapsed time after Adhan, RTL annual Prayer Times PDF, and unified Star Favorites."}</p>
            </div>
            <div class="il-gallery-grid">
              ${screenshots
                .map(
                  (s) => `
                <figure class="il-shot-card">
                  <img src="${escapeHtml(optImg(s.src, "shot"))}" alt="${escapeHtml(s.alt || displayName)}" loading="lazy" decoding="async" fetchpriority="low" />
                  <figcaption class="il-shot-caption">${escapeHtml(t(s.caption, lang))}</figcaption>
                </figure>
              `
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        <section class="il-section" id="downloads">
          <div class="il-section-head">
            <h2>${isAr ? "التحميل الرسمي — نسخة الهاتف (أندرويد)" : "Official Downloads — Android Mobile Edition"}</h2>
            <p>${isAr ? "ملفات APK خاصة بهواتف أندرويد فقط (وليست نسخة الكمبيوتر) مع روابط تحقق SHA-256." : "APK packages for Android phones only (not Windows desktop), with verified SHA-256 checksums."}</p>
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
                    <div class="il-dl-meta">
                      <span>v${escapeHtml(release.version)}</span>
                      <span>${escapeHtml(release.fileSizeLabel)}</span>
                      <span>${escapeHtml(release.releaseDate)}</span>
                    </div>
                    <a class="il-btn ${rec ? "il-btn-gold" : "il-btn-primary"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer" style="width:100%;">
                      ${isAr ? "تحميل الآن" : "Download APK"} — ${escapeHtml(release.fileSizeLabel)}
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
          <div class="il-notice-box">
            <strong>${isAr ? "ملاحظة حول الأذانات ونسخة Windows:" : "Adhan Sources & Windows Note:"}</strong>
            ${
              isAr
                ? "مكتبة الـ 23 أذاناً نُقّيت ووُحّد مستواها الصوتي بصيغة OGG Vorbis (وتعكس وسوم Public Domain Mark 1.0 على Archive.org إعلان رافعي الملفات)، مع دعم استيراد ملف صوتي خاص مستقل لكل صلاة. معمارية التطبيق جاهزة لـ Windows 10/11 وبناء النسخة المكتبية مؤجل لحين تثبيت Visual Studio 2022 C++ Build Tools."
                : "All 23 bundled OGG Vorbis Adhans are loudness-normalized (Archive.org Public Domain Mark 1.0 tags reflect uploader declarations), with per-prayer custom local audio import supported. Windows 10/11 desktop build awaits Visual Studio 2022 C++ Build Tools."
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
                <div><span class="il-feature-icon">${escapeHtml(f.icon || "✨")}</span></div>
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

        ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
      </div>
    `;

    bindCopyButtons(root);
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
