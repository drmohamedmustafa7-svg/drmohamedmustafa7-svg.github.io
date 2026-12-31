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
} from "../../shared/shell.js?v=14";
import {
  loadProductBundle,
  loadActiveEcosystemBundles,
  onEcosystemUpdate,
  t,
  escapeHtml,
  getLatestReleasesByPlatform,
  getHeroImageForContext,
} from "../../shared/data-loader.js?v=14";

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
      const steps = product.guideSteps || [];
      const faqs = product.faqs || [];
      const supportLinks = product.supportLinks || [];
      const relatedBundles = Array.isArray(eco) ? eco : eco?.bundles || [];

      const stats = isAr
        ? [
            { num: "38", label: "ويدجت أنيقة", sub: "تزيّن شاشة موبايلك" },
            { num: "+100", label: "كتاب للقراءة", sub: "معاك في أي وقت بدون نت" },
            { num: "39", label: "عالم وداعية", sub: "دروس هادية بلا إعلانات" },
            { num: "25", label: "صوت أذان نقي", sub: "اختار صوتك المفضل" },
            { num: "0", label: "إعلانات أو اشتراكات", sub: "مجاني لراحة بالك" },
          ]
        : [
            { num: "38", label: "Elegant Widgets", sub: "Right on your home screen" },
            { num: "100+", label: "Books to Read", sub: "Available anytime offline" },
            { num: "39", label: "Trusted Scholars", sub: "Calm ad-free lessons" },
            { num: "25", label: "Adhan Voices", sub: "Pick your favorite voice" },
            { num: "0", label: "Ads or Fees", sub: "Free for peace of mind" },
          ];

      const widgetHighlights = isAr
        ? [
            "🕌 بطاقة القبة الذهبية الفاخرة",
            "⏱️ عدّاد الصلاة القادمة على شاشتك",
            "● مسار صلوات اليوم بالكامل",
            "🔠 خط واضح تكبّره براحتك",
            "🎨 ألوان وشفافية تناسب خلفيتك",
            "🌅 مواعيد الشروق والصلوات الخمس",
            "🌙 التاريخ الهجري والمناسبة القادمة",
          ]
        : [
            "🕌 Golden Dome Card",
            "⏱️ Next-Prayer Countdown",
            "● Daily Prayer Timeline",
            "🔠 Adjustable Clear Text",
            "🎨 Colors & Wallpaper Transparency",
            "🌅 Sunrise & All Five Prayers",
            "🌙 Hijri Date & Next Occasion",
          ];

      const filterTabs = [
        { id: "all", label: isAr ? "الكل" : "All" },
        { id: "home", label: isAr ? "الواجهة الرئيسية" : "Home Screen" },
        { id: "mobile", label: isAr ? "المصحف والأذكار" : "Quran & Adhkar" },
      ];

      const galleryShots = screenshots.filter((s) => s !== widgetBanner);
      const filteredShots =
        galleryFilter === "all"
          ? galleryShots
          : galleryShots.filter((s) => (s.group || "mobile") === galleryFilter);

      const heroIdxInAll = heroImg
        ? [{ src: optImg(heroImg, "shot"), alt: displayName, caption: displayName }]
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
                  ? "كل عبادتك اليومية في مكان واحد هادئ.. بدون إعلانات وبدون نت"
                  : "Your entire daily worship in one calm app — ad-free and offline"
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
                  ${platformIcon("android")} ${isAr ? "حمّل موصول مجاناً" : "Download Mawsool Free"}
                </a>
                <a class="il-btn il-btn-primary" href="#widgets">
                  ${isAr ? "شاهد الويدجت الأنيقة" : "See Elegant Widgets"}
                </a>
                <a class="il-btn il-btn-outline" href="#features">
                  ${isAr ? "هتستفيد إيه؟" : "See Benefits"}
                </a>
              </div>
            </div>

            <div class="il-emblem-card">
              ${
                heroImg
                  ? `<img class="il-hero-showcase" id="ilHeroPreview" src="${escapeHtml(optImg(heroImg, "shot"))}" alt="${displayName}" loading="eager" decoding="async" fetchpriority="high" />`
                  : `<img class="il-emblem-icon" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${displayName}" loading="eager" decoding="async" />`
              }
              <div class="il-emblem-meta">
                <span class="il-emblem-ver">${isAr ? "لهواتف أندرويد الحديثة" : "For Modern Android Phones"}</span>
                <span>${isAr ? "مجاني تماماً · بدون إعلانات · بدون تسجيل" : "Free forever · Zero ads · No sign-up"}</span>
              </div>
            </div>
          </div>
        </section>

        <section class="il-stats-bar" aria-label="${isAr ? "فوائد موصول بالأرقام" : "Mawsool at a Glance"}">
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
              <span class="il-section-kicker">${isAr ? "فائدتك اليومية" : "Everyday Value"}</span>
              <h2>${isAr ? "هتستفيد إيه كل يوم مع موصول؟" : "How Mawsool Makes Your Day Easier"}</h2>
              <p>${isAr ? "بدل ما تتشتت بين تطبيقات كتير مليانة إعلانات، موصول بيجمع لك اللي تحتاجه فعلاً ببساطة وهدوء." : "Skip juggling dozens of noisy apps — Mawsool keeps what matters calm, simple, and ready whenever you need it."}</p>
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
          widgetBanner
            ? `
          <section class="il-section" id="widgets">
            <div class="il-widgets-panel">
              <div class="il-section-head">
                <span class="il-section-kicker">${isAr ? "على شاشة هاتفك · 38 تصميماً" : "On Your Home Screen · 38 Designs"}</span>
                <h2>${isAr ? "مواقيتك قدام عينيك.. من غير ما تفتح التطبيق" : "Your Prayer Times Right Where You Look First"}</h2>
                <p>${isAr ? "اختار الشكل واللون وحجم الخط اللي يريح عينك، وخلّي مواقيت صلاتك والعدّاد التنازلي والتاريخ الهجري ظاهرين بجمال وهدوء على شاشة موبايلك." : "Pick the style, colors, and text size that suit your eye so prayer times, the countdown, and the Hijri date stay peacefully in sight."}</p>
              </div>
              <div class="il-widgets-banner" data-all-shot-idx="${screenshots.indexOf(widgetBanner)}" role="button" tabindex="0">
                <img src="${escapeHtml(optImg(widgetBanner.src, "shot"))}" alt="${escapeHtml(widgetBanner.alt || displayName)}" loading="eager" decoding="async" />
              </div>
              <div class="il-widgets-chips">
                ${widgetHighlights.map((w) => `<span class="il-w-chip">${escapeHtml(w)}</span>`).join("")}
              </div>
            </div>
          </section>`
            : ""
        }

        ${
          galleryShots.length
            ? `
          <section class="il-section" id="gallery">
            <div class="il-section-head">
              <span class="il-section-kicker">${isAr ? "نظرة من الداخل" : "Inside Mawsool"}</span>
              <h2>${isAr ? "شوف هدوء وبساطة التطبيق بنفسك" : "See How Calm & Simple It Feels"}</h2>
              <p>${isAr ? "اضغط على أي صورة لتكبيرها واستعراض الواجهة عن قرب." : "Tap any preview to zoom in and explore up close."}</p>
            </div>
            <div class="il-filter-row" role="tablist" aria-label="${isAr ? "تصفية الصور" : "Filter previews"}">
              ${filterTabs
                .map(
                  (tab) =>
                    `<button type="button" class="il-filter-btn ${galleryFilter === tab.id ? "is-active" : ""}" data-gallery-filter="${tab.id}">${escapeHtml(tab.label)}</button>`
                )
                .join("")}
            </div>
            <div class="il-gallery-grid">
              ${filteredShots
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
            </div>
          </section>`
            : ""
        }

        <section class="il-section" id="features">
          <div class="il-section-head">
            <span class="il-section-kicker">${isAr ? "مصمّم لراحتك" : "Built Around Your Day"}</span>
            <h2>${isAr ? "إزاي موصول هيساعدك في يومك؟" : "Practical Ways Mawsool Helps You Every Day"}</h2>
            <p>${isAr ? "كل ميزة في موصول اتعملت عشان توفر وقتك، تحمي تركيزك، وتخلي المحافظة على صلاتك ووردك أسهل." : "Every detail is here to save your time, protect your focus, and make daily worship effortless."}</p>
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
            <span class="il-section-kicker">${isAr ? "مجاني ومباشر" : "Free & Direct"}</span>
            <h2>${isAr ? "حمّل موصول مجاناً على هاتفك" : "Download Mawsool Free on Your Phone"}</h2>
            <p>${isAr ? "ابدأ خلال دقيقة واحدة — بدون حساب، بدون اشتراكات، وبدون أي إعلانات." : "Start in under a minute — no account, no subscription, and zero ads."}</p>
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
                    </div>
                    <a class="il-btn ${rec ? "il-btn-gold" : "il-btn-primary"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer" style="width:100%;">
                      ${isAr ? "تحميل موصول مجاناً" : "Download Mawsool Free"} — ${escapeHtml(release.fileSizeLabel)}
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
            <strong>${isAr ? "ضمان راحة البال:" : "Peace of Mind Guarantee:"}</strong>
            ${
              isAr
                ? "موصول مجاني مدى الحياة ومصمّم ليحترم خصوصيتك ووقتك — لا إعلانات مزعجة، لا تسجيل حساب إجباري، ويعمل معك في كل مكان حتى عند انقطاع الإنترنت."
                : "Mawsool is free for life and built to respect your time and privacy — zero ads, no forced account sign-up, and reliable offline access anywhere."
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
