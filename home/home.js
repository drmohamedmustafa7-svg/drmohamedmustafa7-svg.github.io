import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
  renderDeviceFrame,
} from "../shared/shell.js";
import {
  loadActiveEcosystemBundles,
  t,
  escapeHtml,
  summarizePlatformVersions,
  getHeroImageForTheme,
  getPrimaryDownload,
} from "../shared/data-loader.js";

const COPY = {
  ar: {
    pageTitle: "برامج د. محمد مصطفى (DMM) — سرعة، خصوصية، وتجربة بلا إعلانات",
    eyebrow: "مجموعة برمجيات DMM الرسمية — للكمبيوتر والموبايل",
    heroTitle: "برامج صُنعت لتُبهرك في كل يوم",
    heroLead:
      "تصفح بلا إعلانات، مشاهدة سينمائية مريحة، تحميل بأقصى سرعة خطك، وتحرير وتحويل PDF مع OCR عربي/إنجليزي بدون إنترنت — كل ذلك مجاناً تماماً وبخصوصية مطلقة.",
    ctaExplore: "استكشف برامجنا وحمّل الآن",
    ctaStory: "كيف تعمل البرامج معاً؟",
    stageOpen: "افتح صفحة البرنامج",
    trust: [
      { icon: "🎁", title: "مجاني بدون اشتراكات", desc: "حمّل واستخدم كل المزايا بحرية بدون حسابات أو رسوم مخفية." },
      { icon: "🛡️", title: "خصوصية كاملة بلا إعلانات", desc: "لا تتبع ولا رفع لملفاتك إلى أي سحابة خارجية بدون إذنك." },
      { icon: "🔒", title: "ملفات موثّقة SHA-256", desc: "تحقق من سلامة وأصالة كل نسخة قبل تثبيتها على جهازك." },
      { icon: "🔄", title: "تحديث تلقائي آمن", desc: "يحدّث كل برنامج نفسه مع الحفاظ على كل إعداداتك وبياناتك." },
    ],
    appsHeading: "استكشف برامجنا",
    appsSub: "اختر البرنامج المناسب لاحتياجك اليومي — كل لقطة شاشة تتكيّف تلقائياً مع الوضع الفاتح والداكن الذي تختاره.",
    openDetails: "المميزات والنسخ",
    quickDownload: "تحميل سريع",
    storyHeading: "يومك الرقمي أسهل حين تعمل برامجك معاً",
    storySub: "بدلاً من تشتّت عشرات الأدوات الثقيلة، كل تطبيق في المنظومة يكمّل الآخر بسلاسة حقيقية.",
    story: [
      { step: "01", id: "space-browser", title: "تصفّح بهدوء تام", desc: "ابدأ في Space Browser بدون إعلانات أو تتبع، ومزامنة مشفّرة بين كمبيوترك وموبايلك." },
      { step: "02", id: "star-player", title: "شاهد واستمع بلمسة", desc: "أرسل أي فيديو أو بث من المتصفح مباشرة إلى Star Player للكمبيوتر أو الموبايل أو التلفاز." },
      { step: "03", id: "magic-download-manager", title: "حمّل بأقصى سرعة", desc: "التقط الملفات والفيديوهات في Magic Download Manager واستكمل أي تحميل متوقف في ~5 MB RAM." },
      { step: "04", id: "pdf-planet", title: "أنجز مستنداتك أوفلاين", desc: "حرّر وحوّل PDF إلى Office وشغّل OCR عربي/إنجليزي محلياً بالكامل داخل PDF Planet." },
    ],
    errorMsg: "تعذر تحميل بيانات البرامج حالياً. يرجى تحديث الصفحة.",
  },
  en: {
    pageTitle: "DMM Software — Pure Speed, Complete Privacy, Zero Ads",
    eyebrow: "Official DMM Software Suite — Desktop & Mobile",
    heroTitle: "Software Crafted to Impress Every Day",
    heroLead:
      "Ad-free browsing, cinema-grade playback, full-speed downloads, and 100% offline PDF editing & AR/EN OCR — completely free, fast, and built around your privacy.",
    ctaExplore: "Explore & Download",
    ctaStory: "How They Work Together",
    stageOpen: "Open product page",
    trust: [
      { icon: "🎁", title: "Free, Zero Subscriptions", desc: "Use every feature freely with no mandatory accounts or hidden fees." },
      { icon: "🛡️", title: "Privacy First, Zero Ads", desc: "No tracking and no silent uploads of your documents or browsing." },
      { icon: "🔒", title: "Verified SHA-256 Builds", desc: "Verify authenticity and integrity for published packages before installing." },
      { icon: "🔄", title: "Safe Auto-Updates", desc: "Every app upgrades in place while keeping your settings and playlists intact." },
    ],
    appsHeading: "Explore Our Software",
    appsSub: "Pick the right app for your daily workflow — screenshots automatically match the Light or Dark theme you choose.",
    openDetails: "Explore & Editions",
    quickDownload: "Quick Download",
    storyHeading: "Better Together Across Your Entire Day",
    storySub: "Replace cluttered, bloated apps with focused tools built to hand off work seamlessly.",
    story: [
      { step: "01", id: "space-browser", title: "Browse Without Noise", desc: "Start inside Space Browser with built-in ad blocking and end-to-end encrypted sync." },
      { step: "02", id: "star-player", title: "Watch & Listen Instantly", desc: "Hand off web videos directly to Star Player on Windows, Android, Smart TV, or car screens." },
      { step: "03", id: "magic-download-manager", title: "Download at Full Speed", desc: "Capture streams and files in Magic Download Manager with instant resume in ~5 MB RAM." },
      { step: "04", id: "pdf-planet", title: "Master PDFs Offline", desc: "Edit real PDF text, convert to Office, and run AR/EN OCR 100% locally in PDF Planet." },
    ],
    errorMsg: "Unable to load software catalog right now. Please refresh the page.",
  },
};

async function boot() {
  const root = document.getElementById("home-root");
  let state;
  try {
    await initShell({ activeRoute: "./index.html" });
    state = await loadActiveEcosystemBundles();
  } catch (err) {
    console.error(err);
    const lang = getLang();
    root.innerHTML = `<div class="container"><div class="shell-state-box">${escapeHtml(COPY[lang].errorMsg)}</div></div>`;
    return;
  }

  let selectedStageId = state.bundles[0]?.product.id || null;

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const c = COPY[lang];
    document.title = c.pageTitle;

    const stageBundle =
      state.bundles.find((b) => b.product.id === selectedStageId) || state.bundles[0];
    const stageHeroSrc = stageBundle ? getHeroImageForTheme(stageBundle.product, theme) : null;
    const stageSummaries = stageBundle
      ? summarizePlatformVersions(stageBundle.product, stageBundle.releases)
      : [];
    const stageVerBadge = stageSummaries[0]?.versionLabel || "";

    const stageTabsHtml = state.bundles
      .map(({ entry, product }) => {
        const active = product.id === stageBundle?.product.id;
        return `
          <button
            type="button"
            class="home-stage-tab ${active ? "is-active" : ""}"
            data-stage-id="${escapeHtml(product.id)}"
            style="--tab-accent: ${escapeHtml(product.design?.accent || "#3b82f6")};"
          >
            <img src="${escapeHtml(product.assets.logo)}" alt="" />
            <span>${escapeHtml(t(entry.navLabel, lang) || product.name)}</span>
          </button>`;
      })
      .join("");

    const cardsHtml = state.bundles
      .map(({ product, releases }) => {
        const heroSrc = getHeroImageForTheme(product, theme);
        const summaries = summarizePlatformVersions(product, releases);
        const topVer = summaries[0]?.versionLabel || "—";
        const primaryDl = getPrimaryDownload(product, releases);
        const highlights = (product.highlights || []).slice(0, 3);
        const cardAccent = product.design?.accent || "#3b82f6";

        return `
          <article class="home-product-card" data-product-id="${escapeHtml(product.id)}" style="--card-accent: ${escapeHtml(cardAccent)};">
            ${heroSrc ? `
              <a class="home-card-media" href="${escapeHtml(product.route)}" aria-label="${escapeHtml(product.name)}">
                <img src="${escapeHtml(heroSrc)}" alt="${escapeHtml(product.name)} (${escapeHtml(theme)} preview)" loading="lazy" />
              </a>` : ""}
            <div class="home-card-body">
              <div class="home-card-head">
                <div class="home-card-identity">
                  <img class="home-card-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" loading="lazy" />
                  <div class="home-card-title-group">
                    <h3>${escapeHtml(product.name)}</h3>
                    <span class="home-card-cat">${escapeHtml(t(product.category, lang))}</span>
                  </div>
                </div>
                <span class="home-card-ver">${escapeHtml(topVer)}</span>
              </div>

              <p class="home-card-desc">${escapeHtml(t(product.shortDescription, lang))}</p>

              ${highlights.length ? `
                <ul class="home-card-benefits">
                  ${highlights.map((h) => `<li>${escapeHtml(t(h, lang))}</li>`).join("")}
                </ul>` : ""}

              <div class="home-platforms-row">
                ${summaries.map((s) => `<span class="home-platform-chip">${escapeHtml(t(s.platform.shortLabel || s.platform.label, lang))} · ${escapeHtml(s.versionLabel)}</span>`).join("")}
              </div>

              <div class="home-card-actions">
                <a class="home-btn home-btn-primary" href="${escapeHtml(product.route)}">${escapeHtml(c.openDetails)}</a>
                ${primaryDl ? `<a class="home-btn home-btn-secondary" href="${escapeHtml(primaryDl.release.downloadUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.quickDownload)} (${escapeHtml(primaryDl.release.fileSizeLabel)})</a>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const storyHtml = c.story
      .map((item) => {
        const b = state.bundles.find((x) => x.product.id === item.id);
        const href = b ? b.product.route : "#products";
        return `
          <a class="home-story-card" href="${escapeHtml(href)}">
            <span class="home-story-step">${escapeHtml(item.step)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </a>`;
      })
      .join("");

    root.innerHTML = `
      <section class="home-hero">
        <div class="container home-hero-grid">
          <div>
            <span class="home-eyebrow">${escapeHtml(c.eyebrow)}</span>
            <h1>${escapeHtml(c.heroTitle)}</h1>
            <p class="home-lead">${escapeHtml(c.heroLead)}</p>
            <div class="home-cta-row">
              <a class="home-btn home-btn-primary" href="#products">${escapeHtml(c.ctaExplore)}</a>
              <a class="home-btn home-btn-secondary" href="#ecosystem-story">${escapeHtml(c.ctaStory)}</a>
            </div>
          </div>

          <div class="home-stage-wrap">
            <div class="home-stage-tabs" role="tablist" aria-label="Product Previews">
              ${stageTabsHtml}
            </div>
            ${stageBundle && stageHeroSrc ? renderDeviceFrame({
              title: `${stageBundle.product.name} — ${theme === "light" ? "Light" : "Dark"}`,
              badge: stageVerBadge,
              src: stageHeroSrc,
              alt: `${stageBundle.product.name} real ${theme} preview`,
              aspectClass: "home-stage-body",
            }) : ""}
            ${stageBundle ? `
              <div class="home-stage-caption">
                <span>${escapeHtml(t(stageBundle.product.tagline, lang))}</span>
                <a href="${escapeHtml(stageBundle.product.route)}">${escapeHtml(c.stageOpen)} ${lang === "ar" ? "←" : "→"}</a>
              </div>` : ""}
          </div>
        </div>
      </section>

      <section class="home-trust" aria-label="Trust Pillars">
        <div class="container home-trust-grid">
          ${c.trust.map((tr) => `
            <div class="home-trust-item">
              <span class="home-trust-icon" aria-hidden="true">${tr.icon}</span>
              <div>
                <strong>${escapeHtml(tr.title)}</strong>
                <span>${escapeHtml(tr.desc)}</span>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section id="products" class="home-section">
        <div class="container">
          <div class="home-section-head">
            <h2>${escapeHtml(c.appsHeading)}</h2>
            <p>${escapeHtml(c.appsSub)}</p>
          </div>
          <div class="home-products-grid">${cardsHtml}</div>
        </div>
      </section>

      <section id="ecosystem-story" class="home-section">
        <div class="container">
          <div class="home-section-head">
            <h2>${escapeHtml(c.storyHeading)}</h2>
            <p>${escapeHtml(c.storySub)}</p>
          </div>
          <div class="home-story-grid">${storyHtml}</div>
        </div>
      </section>
    `;

    root.querySelectorAll("[data-stage-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedStageId = btn.dataset.stageId;
        render();
      });
    });
  }

  render();
  onLangChange(render);
  onThemeChange(render);
}

boot();
