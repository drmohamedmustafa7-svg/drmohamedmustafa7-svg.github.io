import {
  initShell,
  getLang,
  getTheme,
  onLangChange,
  onThemeChange,
  optImg,
  openLightbox,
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
    try {
      const lang = getLang();
      const theme = getTheme();
      const isAr = lang === "ar";
      const displayName = isAr ? "موصول 3" : "Mawsool 3";
      document.title = `${displayName} — ${isAr ? "نسخة الهاتف (أندرويد)" : "Android Mobile Edition"} — ${t(product.tagline, lang)} | DMM`;

      const groups = getLatestReleasesByPlatform(product, releases);
      const primaryItem = groups
        .flatMap((g) => g.items)
        .find((i) => i.edition.recommended && i.release);
      const latestVer = primaryItem?.release?.version || "3.0.0";
      const heroImg = getHeroImageForContext(product, theme, lang);
      const benefits = product.quickBenefits || [];
      const features = product.features || [];
      const screenshots = (product.assets && product.assets.screenshots) || [];
      const steps = product.guideSteps || [];
      const faqs = product.faqs || [];
      const supportLinks = product.supportLinks || [];
      const relatedBundles = Array.isArray(eco) ? eco : (eco?.bundles || []);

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
                <span>${isAr ? "38 ويدجت حية · تقويم دار الإفتاء وأم القرى · 101 كتاب PDF محقق · 39 داعية بكاش محلي" : "38 Live Widgets · Dar Al-Ifta & Umm Al-Qura Hijri · 101 Verified PDFs · 39 Cached Scholars"}</span>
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
              <p>${isAr ? `معاينة واجهات موصول (الإصدار v${escapeHtml(latestVer)}): الشاشة الرئيسية المضغوطة (6 صفوف) ومجلداتها، المصاحف المصوّرة والتجويد، 38 ويدجت حية بخط حتى 160% وتقويم دار الإفتاء وأم القرى و101 كتاب PDF، الأوراد اليومية، السبحة بلا إطار، ومكتبة المحاضرات المفتوحة بلا إعلانات.` : `Preview of موصول (v${escapeHtml(latestVer)}): compact 6-row home screen with folders, Tajweed & scanned Mushafs, 38 live widgets with up to 160% scaling, official Hijri sync & 101 verified PDFs, Daily Wirds, frameless Tasbeeh, and open ad-free lectures.`}</p>
            </div>
            <div class="il-gallery-grid">
              ${screenshots
                .map(
                  (s, idx) => `
                <figure class="il-shot-card" data-shot-idx="${idx}" role="button" tabindex="0" style="cursor:pointer;">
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
                ? "تضم المكتبة 25 أذاناً نقياً موحّد الصوت بصيغة OGG Vorbis (تم فحصها تقنياً، واعتماد أذان المدينة — البخاري افتراضياً بتلاشٍ نظيف مع إصلاح WakeLock وAudioFocusRequest لمنع الانقطاع)، وتدعم تعيين أذان أو ملف صوتي خاص مستقل لكل صلاة. معمارية التطبيق جاهزة لـ Windows 10/11 وبناء النسخة المكتبية مؤجل لحين تثبيت Visual Studio 2022 C++ Build Tools."
                : "All 25 bundled OGG Vorbis Adhans are loudness-normalized (audited technically with Madinah Bukhari as the calm clean-fade default plus WakeLock & AudioFocusRequest fixes), supporting per-prayer custom local audio import. Windows 10/11 desktop build awaits Visual Studio 2022 C++ Build Tools."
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
            <p>${isAr ? "منظومة إسلامية شاملة تجمع التلاوة، البث المباشر، المحاضرات المفتوحة، العبادات اليومية، وأدوات الحفظ والنسخ الاحتياطي." : "A comprehensive Islamic suite spanning Quran reading, live broadcasts, open lectures, daily worship, memorization, and backups."}</p>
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

        ${
          relatedBundles.length
            ? `
          <section class="il-section">
            <div class="il-section-head">
              <h2>${isAr ? "برامج أخرى من منظومة DMM" : "More DMM Ecosystem Apps"}</h2>
            </div>
            ${renderRelatedProductsHtml(relatedBundles, PRODUCT_ID, lang)}
          </section>`
            : ""
        }
      </div>
    `;

      bindCopyButtons(root);

      const lbItems = screenshots.map((s) => ({
        src: optImg(s.src, "shot"),
        alt: s.alt || displayName,
        caption: t(s.caption, lang),
      }));
      root.querySelectorAll("[data-shot-idx]").forEach((card) => {
        const open = () => openLightbox(lbItems, Number(card.dataset.shotIdx || 0));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    } catch (err) {
      console.error("Failed to render Mawsool page:", err);
      root.innerHTML = `<div class="container"><div class="shell-state-box">تعذّر عرض صفحة تطبيق موصول. يرجى تحديث الصفحة.</div></div>`;
    }
  }

  render();
  onEcosystemUpdate(async () => {
    try {
      [bundle, eco] = await Promise.all([
        loadProductBundle(PRODUCT_ID),
        loadActiveEcosystemBundles(),
      ]);
      product = bundle.product;
      releases = bundle.releases;
      render();
    } catch (err) {
      console.error("Background update error on Mawsool page:", err);
    }
  });
  onLangChange(render);
  onThemeChange(render);
}

boot();
