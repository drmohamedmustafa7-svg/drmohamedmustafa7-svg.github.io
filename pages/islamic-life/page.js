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
} from "../../shared/shell.js?v=13";
import {
  loadProductBundle,
  loadActiveEcosystemBundles,
  onEcosystemUpdate,
  t,
  escapeHtml,
  getLatestReleasesByPlatform,
  getHeroImageForContext,
} from "../../shared/data-loader.js?v=13";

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
  let galleryFilter = "all";

  function render() {
    try {
      const lang = getLang();
      const theme = getTheme();
      const isAr = lang === "ar";
      const displayName = isAr ? "موصول" : "Mawsool";
      document.title = `${displayName} — ${isAr ? "رفيقك اليومي للعبادة والقرآن" : "Your Daily Worship & Quran Companion"} | DMM`;

      const groups = getLatestReleasesByPlatform(product, releases);
      const allReleases = groups
        .flatMap((g) => g.items.map((item) => ({ platform: g.platform, ...item })))
        .filter((item) => Boolean(item.release));
      const primaryItem =
        allReleases.find((i) => i.edition.recommended) || allReleases[0] || null;
      const latestVer = primaryItem?.release?.version || "3.0.0";
      const heroImg = getHeroImageForContext(product, theme, lang);
      const benefits = product.quickBenefits || [];
      const features = product.features || [];
      const screenshots = (product.assets && product.assets.screenshots) || [];
      const widgetBanner = screenshots.find(
        (s) => s.group === "widgets" && s.src.includes("showcase-widgets")
      );
      const widgetShots = screenshots.filter(
        (s) => s.group === "widgets" && !s.src.includes("showcase-widgets")
      );
      const steps = product.guideSteps || [];
      const faqs = product.faqs || [];
      const supportLinks = product.supportLinks || [];
      const relatedBundles = Array.isArray(eco) ? eco : eco?.bundles || [];

      const stats = isAr
        ? [
            { num: "38", label: "ويدجت حية", sub: "على شاشتك الرئيسية" },
            { num: "101", label: "كتاب PDF محقق", sub: "تحميل وقراءة أوفلاين" },
            { num: "39", label: "داعية وعالم", sub: "بكاش محلي ذكي" },
            { num: "25", label: "أذان نقي", sub: "موحّد الصوت وواضح" },
            { num: "0", label: "إعلانات أو اشتراكات", sub: "مجاني لراحة بالك" },
          ]
        : [
            { num: "38", label: "Live Widgets", sub: "Right on your home screen" },
            { num: "101", label: "Verified PDF Books", sub: "Offline download & read" },
            { num: "39", label: "Scholars & Teachers", sub: "Smart local cache" },
            { num: "25", label: "Pure Adhan Voices", sub: "Normalized & clear" },
            { num: "0", label: "Ads or Subscriptions", sub: "Built for peace of mind" },
          ];

      const widgetHighlights = isAr
        ? [
            "✨ ويدجت مطابق 100% لبطاقة الرئيسية",
            "🕌 بطاقة القبة الذهبية (أخضر × ذهبي)",
            "● مسار الصلوات بالنقاط",
            "⊞ شبكة البطاقات الست",
            "🔠 تكبير خط خطي 80%–160%",
            "📏 صف واحد حقيقي (40dp)",
            "🌅 الشروق في جميع المواقيت",
            "🎉 محدد المناسبة الإسلامية",
          ]
        : [
            "✨ 100% Home-Card Replica",
            "🕌 Royal Golden Dome Card",
            "● Prayer Timeline Dots",
            "⊞ Six-Cards Grid",
            "🔠 Linear 80%–160% Font Scale",
            "📏 True 1-Row Bars (40dp)",
            "🌅 Sunrise in Every Widget",
            "🎉 Islamic Occasion Selector",
          ];

      const filterTabs = [
        { id: "all", label: isAr ? "الكل" : "All" },
        { id: "home", label: isAr ? "الواجهة الرئيسية" : "Home Screen" },
        { id: "widgets", label: isAr ? "الويدجت" : "Live Widgets" },
        { id: "mobile", label: isAr ? "المصحف والمكتبة والمرئيات" : "Mushaf, Library & More" },
      ];

      const filteredShots =
        galleryFilter === "all"
          ? screenshots
          : screenshots.filter((s) => (s.group || "mobile") === galleryFilter);

      const heroIdxInAll = heroImg
        ? [{ src: optImg(heroImg, "shot"), alt: displayName, caption: `${displayName} — v${latestVer}` }]
        : [];
      const lbItems = screenshots.map((s) => ({
        src: optImg(s.src, "shot"),
        alt: s.alt || displayName,
        caption: t(s.caption, lang),
      }));

      root.innerHTML = `
      <div class="container">
        <nav class="il-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${displayName}</span>
        </nav>

        <section class="il-hero">
          <div class="il-hero-grid">
            <div>
              <div class="il-identity">
                <img class="il-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${displayName}" width="78" height="78" loading="eager" decoding="async" />
                <div>
                  <div class="il-kicker-row">
                    <span class="il-kicker">${escapeHtml(t(product.category, lang))}</span>
                    <span class="il-ver-pill" dir="ltr">v${escapeHtml(latestVer)}</span>
                  </div>
                  <h1>${displayName}</h1>
                </div>
              </div>
              <p class="il-hero-headline">${
                isAr
                  ? "سكينة يومك وعبادتك.. بين يديك وبلا إعلانات أو تشتيت"
                  : "Calm daily worship — accurate, private, and completely ad-free"
              }</p>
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
                <a class="il-btn il-btn-gold" href="#downloads">
                  ${platformIcon("android")} ${isAr ? "حمّل موصول للأندرويد" : "Download Mawsool"} (v${escapeHtml(latestVer)})
                </a>
                <a class="il-btn il-btn-primary" href="#widgets">
                  ${isAr ? "استعراض الويدجت (38)" : "See 38 Live Widgets"}
                </a>
                <a class="il-btn il-btn-outline" href="#gallery">
                  ${isAr ? "استعراض الواجهات" : "Preview Screens"}
                </a>
              </div>
            </div>

            <div class="il-emblem-card">
              ${
                heroImg
                  ? `<img class="il-hero-showcase" id="ilHeroPreview" src="${escapeHtml(optImg(heroImg, "shot"))}" alt="${displayName} v${escapeHtml(latestVer)}" loading="eager" decoding="async" fetchpriority="high" />`
                  : `<img class="il-emblem-icon" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${displayName}" loading="eager" decoding="async" />`
              }
              <div class="il-emblem-meta">
                <span class="il-emblem-ver" dir="ltr">Android · v${escapeHtml(latestVer)}</span>
                <span>${isAr ? "هواتف أندرويد الحديثة (Android 7.0+)" : "Modern Android phones (Android 7.0+)"}</span>
              </div>
            </div>
          </div>
        </section>

        <section class="il-stats-bar" aria-label="${isAr ? "أرقام موصول" : "Mawsool Highlights"}">
          ${stats
            .map(
              (st) => `
            <div class="il-stat-card">
              <span class="il-stat-num">${escapeHtml(st.num)}</span>
              <span class="il-stat-label">${escapeHtml(st.label)}</span>
              <span class="il-stat-sub">${escapeHtml(st.sub)}</span>
            </div>`
            )
            .join("")}
        </section>

        ${
          benefits.length
            ? `
          <section class="il-section">
            <div class="il-section-head">
              <span class="il-section-kicker">${isAr ? "القيمة الحقيقية في يومك" : "Daily Peace of Mind"}</span>
              <h2>${isAr ? "لماذا يرافقك موصول كل يوم؟" : "Why Mawsool Fits Effortlessly Into Your Day"}</h2>
              <p>${isAr ? "كل تفصيلة صُمّمت لتسهّل عليك المحافظة على صلاتك ووردك وذكرك بهدوء وثقة — حتى لو كنت بدون إنترنت." : "Every screen is crafted to help you stay consistent with prayer, Quran, and remembrance — calmly and reliably, even offline."}</p>
            </div>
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
          widgetBanner || widgetShots.length
            ? `
          <section class="il-section" id="widgets">
            <div class="il-widgets-panel">
              <div class="il-section-head">
                <span class="il-section-kicker">${isAr ? "استوديو الويدجت · 38 تصميماً حياً" : "Live Widget Studio · 38 Designs"}</span>
                <h2>${isAr ? "مواقيتك وأذكارك على شاشتك الرئيسية بلمحة عين" : "Your Prayer Times & Adhkar at a Single Glance"}</h2>
                <p>${isAr ? "اختر من 38 ويدجت حية تضع مواقيتك وأذكارك أمام عينيك على الشاشة الرئيسية: بطاقة الرئيسية المطابقة، بطاقة القبة الذهبية، مسار الصلوات بالنقاط، شبكة البطاقات الست، والشريط الصف الواحد — مع تكبير خط خطي حتى 160%." : "Choose from 38 live native widgets that bring prayer times & Adhkar to your home screen: the 100% Home-Card Replica, Royal Golden Dome, Timeline Dots, Six-Cards Grid, and sleek 1-row bars with linear font scaling up to 160%."}</p>
              </div>
              ${
                widgetBanner
                  ? `
                <div class="il-widgets-banner" data-all-shot-idx="${screenshots.indexOf(widgetBanner)}" role="button" tabindex="0">
                  <img src="${escapeHtml(optImg(widgetBanner.src, "shot"))}" alt="${escapeHtml(widgetBanner.alt || displayName)}" loading="eager" decoding="async" />
                </div>`
                  : ""
              }
              <div class="il-widgets-chips">
                ${widgetHighlights.map((w) => `<span class="il-w-chip">${escapeHtml(w)}</span>`).join("")}
              </div>
              ${
                !widgetBanner && widgetShots.length
                  ? `
                <div class="il-widgets-shots">
                  ${widgetShots
                    .map((s) => {
                      const idx = screenshots.indexOf(s);
                      return `
                      <figure class="il-shot-card" data-all-shot-idx="${idx}" role="button" tabindex="0">
                        <div class="il-shot-media">
                          <img src="${escapeHtml(optImg(s.src, "shot"))}" alt="${escapeHtml(s.alt || displayName)}" loading="eager" decoding="async" />
                        </div>
                        <figcaption class="il-shot-caption">${escapeHtml(t(s.caption, lang))}</figcaption>
                      </figure>`;
                    })
                    .join("")}
                </div>`
                  : ""
              }
            </div>
          </section>`
            : ""
        }

        ${
          screenshots.length
            ? `
          <section class="il-section" id="gallery">
            <div class="il-section-head">
              <span class="il-section-kicker">${isAr ? "استعراض الواجهات · v" + escapeHtml(latestVer) : "UI Preview · v" + escapeHtml(latestVer)}</span>
              <h2>${isAr ? "جولة داخل تجربة موصول" : "Inside the Mawsool Experience"}</h2>
              <p>${isAr ? "استعرض أبرز واجهات موصول ومزايا الإصدار v3.0.0 — اضغط على أي صورة لتكبيرها." : "Explore Mawsool's key screens and v3.0.0 highlights — click any image to zoom in."}</p>
            </div>
            <div class="il-filter-row" role="tablist" aria-label="${isAr ? "تصفية اللقطات" : "Filter screenshots"}">
              ${filterTabs
                .map(
                  (tab) =>
                    `<button type="button" class="il-filter-btn ${galleryFilter === tab.id ? "is-active" : ""}" data-gallery-filter="${tab.id}">${escapeHtml(tab.label)}</button>`
                )
                .join("")}
            </div>
            <div class="il-gallery-grid">
              ${(galleryFilter === "all" && widgetBanner
                ? filteredShots.filter((s) => s !== widgetBanner)
                : filteredShots
              )
                .map((s) => {
                  const idx = screenshots.indexOf(s);
                  const isWide = s.src.includes("showcase-widgets");
                  return `
                  <figure class="il-shot-card ${isWide ? "is-wide" : ""}" data-all-shot-idx="${idx}" role="button" tabindex="0">
                    <div class="il-shot-media">
                      <img src="${escapeHtml(optImg(s.src, "shot"))}" alt="${escapeHtml(s.alt || displayName)}" loading="eager" decoding="async" />
                    </div>
                    <figcaption class="il-shot-caption">${escapeHtml(t(s.caption, lang))}</figcaption>
                  </figure>`;
                })
                .join("")}
            </div>
          </section>`
            : ""
        }

        <section class="il-section" id="features">
          <div class="il-section-head">
            <span class="il-section-kicker">${isAr ? "جديد الإصدار v" + escapeHtml(latestVer) : "What's New in v" + escapeHtml(latestVer)}</span>
            <h2>${isAr ? "كل ما تحتاجه لتستغني عن التطبيقات المزدحمة" : "Everything You Need in One Calm App"}</h2>
            <p>${isAr ? "تطويرات عملية تركّز على دقة المواقيت، سرعة الوصول، وحفظ وقتك وخصوصيتك." : "Practical upgrades focused on accurate prayer times, instant access, and protecting your focus and privacy."}</p>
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

        <section class="il-section" id="downloads">
          <div class="il-section-head">
            <span class="il-section-kicker">${isAr ? "تحميل مباشر وموثّق" : "Direct Verified Download"}</span>
            <h2>${isAr ? "التحميل الرسمي — موصول لهواتف أندرويد" : "Official Download — Mawsool for Android"}</h2>
            <p>${isAr ? "ملف APK الرسمي لأغلب هواتف أندرويد الحديثة مع بصمة تحقق SHA-256، مجاني تماماً وبدون أي إعلانات." : "Official APK for modern Android phones with verified SHA-256 checksum — free forever with zero ads."}</p>
          </div>
          <div class="il-downloads-grid">
            ${allReleases
              .map(({ platform, edition, release }) => {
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
                      ${isAr ? "تحميل موصول الآن" : "Download Mawsool Now"} — ${escapeHtml(release.fileSizeLabel)}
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
            <strong>${isAr ? "ملاحظة حول الأذان والتقويم:" : "Adhan & Calendar Note:"}</strong>
            ${
              isAr
                ? "تضم المكتبة 25 أذاناً نقياً موحّد الصوت بصيغة OGG Vorbis (مع اعتماد أذان المدينة — البخاري افتراضياً بتلاشٍ نظيف وإصلاح WakeLock وAudioFocusRequest لمنع الانقطاع)، وإمكانية تخصيص أذان مستقل لكل صلاة. كما يتزامن التاريخ الهجري تلقائياً مع دار الإفتاء المصرية في مصر وتقويم أم القرى في السعودية."
                : "Includes 25 loudness-normalized OGG Vorbis Adhans (Madinah Bukhari clean-fade default with WakeLock & AudioFocusRequest fixes) plus per-prayer custom audio selection. Hijri dates sync automatically with Dar Al-Ifta Egypt in EG and Umm Al-Qura in SA."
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

        ${
          steps.length
            ? `
          <section class="il-section">
            <div class="il-section-head">
              <h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2>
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

      const heroPreview = root.querySelector("#ilHeroPreview");
      if (heroPreview && heroIdxInAll.length) {
        heroPreview.addEventListener("click", () => openLightbox(heroIdxInAll, 0));
      }

      root.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          galleryFilter = btn.getAttribute("data-gallery-filter") || "all";
          render();
        });
      });

      root.querySelectorAll("[data-all-shot-idx]").forEach((card) => {
        const open = () => openLightbox(lbItems, Number(card.dataset.allShotIdx || 0));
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
