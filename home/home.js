import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
  onThemeIntent,
  optImg,
  detectUserPlatform,
  isMobileViewport,
  platformIcon,
  renderDualDeviceFrame,
  renderMobilePromoFrame,
  renderResponsivePromoMedia,
  renderDeviceFrame,
} from "../shared/shell.js?v=13";
import {
  loadActiveEcosystemBundles,
  onEcosystemUpdate,
  t,
  productDisplayName,
  escapeHtml,
  getLatestReleasesByPlatform,
  summarizePlatformVersions,
  getHeroImageForContext,
  hasMobileVisuals,
  getMobilePromoForContext,
  getMobileScreenForContext,
} from "../shared/data-loader.js?v=13";

const AUTOPLAY_MS = 5500;

const COPY = {
  ar: {
    pageTitle: "برامج د. محمد مصطفى (DMM) — متجر التطبيقات الرسمي",
    eyebrow: "تطبيقات DMM — مجانية بالكامل وبدون إعلانات",
    heroTitle: "برامج ذكية تريّحك وتنجز يومك أسرع",
    heroLead: "كل اللي تحتاجه لمستنداتك، تصفحك، فيديوهاتك، تحميلاتك، وعبادتك اليومية — برامج سريعة ومجانية بالكامل، بدون إعلانات وبدون اشتراكات.",
    dockTitle: "تطبيقاتنا",
    dockHint: "اضغط لفتح البرنامج",
    desktopTab: "كمبيوتر",
    mobileTab: "موبايل",
    flipToMobile: "📱 عرض الموبايل",
    flipToDesktop: "🖥️ عرض الكمبيوتر",
    mobileBadge: "📱 نسخة الموبايل",
    openApp: "افتح صفحة البرنامج",
    pickEdition: "اختر نسختك للتحميل",
    quickLook: "نظرة سريعة",
    shelfHeading: "تصفّح تطبيقاتنا",
    shelfSub: "اختر التطبيق المناسب لك وحمّل نسختك للكمبيوتر أو الموبايل في ثوانٍ.",
    deviceHintWindows: "✨ يبدو أنك تستخدم كمبيوتر ويندوز — ظللنا لك نسخ الكمبيوتر باللون الذهبي.",
    deviceHintAndroid: "✨ يبدو أنك تستخدم موبايل أندرويد — عرضنا لك صور الموبايل أولاً وظللنا نسخ الموبايل.",
    deviceHintOther: "اختار 🖥️ للكمبيوتر ويندوز أو 📱 للموبايل أندرويد حسب جهازك.",
    availableDownloads: "اختر نسختك المناسبة لجهازك:",
    winOnly: "🖥️ للكمبيوتر ويندوز فقط",
    androidOnly: "📱 للموبايل أندرويد فقط",
    winAndAndroid: "🖥️ كمبيوتر + 📱 موبايل",
    trust: [
      { icon: "🎁", title: "مجانية مدى الحياة", desc: "استخدم كل المزايا بحرية بدون اشتراك شهري أو رسوم مخفية." },
      { icon: "🔒", title: "خصوصية تامة على جهازك", desc: "ملفاتك وكلمات سرك تفضل عندك وحدك ومش بتترفع لأي مكان." },
      { icon: "⚡", title: "سريعة وخالية من الإعلانات", desc: "برامج هادية تحترم وقتك وتركيزك بدون نوافذ مزعجة." },
      { icon: "🔄", title: "تحديثات سلسة بدون قلق", desc: "كل ما تنزل تحسينات جديدة بتوصلك بسهولة ومن غير ما يضيع شغلك." },
    ],
    ecoHeading: "تطبيقات بتكمّل بعض في يومك",
    ecoSub: "بدل ما تتنقل بين عشرات المواقع والتطبيقات — كل حاجة بتشتغل مع بعض بسلاسة وهدوء.",
    ecoSteps: [
      { icon: "🌐", title: "تصفّح براحتك", desc: "افتح مواقعك بسرعة وبدون إعلانات مزعجة أو استهلاك زايد للباقة مع Space Browser." },
      { icon: "⚡", title: "شاهد أو احفظ فوراً", desc: "لو قابلك فيديو، شغّله فوراً في Star Player أو احفظه على جهازك مع Magic Download." },
      { icon: "📄", title: "أنجز ملفاتك بخصوصية", desc: "عدّل وحوّل ملفات PDF في PDF Planet، واضغط وفك ملفاتك بسرعة في Rarify." },
      { icon: "🕌", title: "نظّم عبادتك اليومية", desc: "مواقيت دقيقة وأذان وقرآن وأذكار معك دايماً بدون إنترنت في تطبيق موصول." },
    ],
    modalClose: "إغلاق",
    modalPickHeading: "اختر النسخة المناسبة لجهازك",
    modalFullPage: "افتح الصفحة الكاملة للبرنامج",
    errorMsg: "تعذّر تحميل بيانات البرامج حالياً. حدّث الصفحة وجرب تاني.",
  },
  en: {
    pageTitle: "DMM Apps — Official App Store",
    eyebrow: "Official DMM Apps — Free & Ad-Free",
    heroTitle: "Smart, Calm Apps Built for Everyday Life",
    heroLead: "Everything you need for documents, browsing, media, downloads, and daily worship — fast, private, completely free, and ad-free.",
    dockTitle: "Our Apps",
    dockHint: "Click to open app",
    desktopTab: "Desktop",
    mobileTab: "Mobile",
    flipToMobile: "📱 Mobile view",
    flipToDesktop: "🖥️ Desktop view",
    mobileBadge: "📱 Mobile Edition",
    openApp: "Open App Page",
    pickEdition: "Choose Edition & Download",
    quickLook: "Quick Look",
    shelfHeading: "Explore Our Apps",
    shelfSub: "Pick the app you need and grab the right download for your PC or phone in seconds.",
    deviceHintWindows: "✨ Looks like you're on Windows — PC downloads are highlighted for you.",
    deviceHintAndroid: "✨ Looks like you're on Android — mobile showcases and phone downloads are highlighted first.",
    deviceHintOther: "Pick 🖥️ for Windows PC or 📱 for Android phone based on your device.",
    availableDownloads: "Pick the right download for your device:",
    winOnly: "🖥️ Windows PC Only",
    androidOnly: "📱 Android Phone Only",
    winAndAndroid: "🖥️ PC + 📱 Phone",
    trust: [
      { icon: "🎁", title: "Free for Life", desc: "Enjoy every feature freely with zero subscriptions or hidden fees." },
      { icon: "🔒", title: "Private on Your Device", desc: "Your files and passwords stay yours alone — never uploaded anywhere." },
      { icon: "⚡", title: "Fast & Ad-Free", desc: "Calm apps that respect your time and focus with zero annoying popups." },
      { icon: "🔄", title: "Worry-Free Updates", desc: "New improvements arrive smoothly without ever wiping your work." },
    ],
    ecoHeading: "Apps that work hand in hand",
    ecoSub: "Skip juggling dozens of random tools — everything works smoothly together for everyday life.",
    ecoSteps: [
      { icon: "🌐", title: "Browse Without Clutter", desc: "Open sites faster without annoying ads or wasted data in Space Browser." },
      { icon: "⚡", title: "Watch or Save Instantly", desc: "Send any web video straight to Star Player or save it with Magic Download." },
      { icon: "📄", title: "Finish Files Privately", desc: "Edit and convert PDFs in PDF Planet, or compress and unpack files fast with Rarify." },
      { icon: "🕌", title: "Stay Grounded Every Day", desc: "Keep accurate prayer times, Adhan, Quran, and Adhkar with you offline in Mawsool." },
    ],
    modalClose: "Close",
    modalPickHeading: "Pick the right edition for your device",
    modalFullPage: "Open Full App Page",
    errorMsg: "Unable to load apps right now. Please refresh the page.",
  },
};

function shortEditionLabel(edition, lang) {
  const isAr = lang === "ar";
  if (edition.platform === "windows") {
    if (edition.id.includes("portable")) return isAr ? "ويندوز — محمولة" : "Windows — Portable";
    if (edition.id.includes("lite")) return isAr ? "ويندوز — خفيفة" : "Windows — Light";
    if (edition.id.includes("full")) return isAr ? "ويندوز — كاملة" : "Windows — Full";
    return isAr ? "ويندوز — تثبيت" : "Windows — Setup";
  }
  if (edition.platform === "android") {
    if (edition.id.includes("universal")) return isAr ? "أندرويد — شاملة" : "Android — Universal";
    if (edition.id.includes("arm64")) return isAr ? "أندرويد — حديثة" : "Android — Modern";
    return isAr ? "أندرويد — موبايل" : "Android — Mobile";
  }
  return t(edition.name, lang);
}

function shortEditionHint(edition, lang) {
  const isAr = lang === "ar";
  if (edition.platform === "windows") {
    if (edition.id.includes("portable")) return isAr ? "بدون تثبيت / فلاشة" : "No install / USB";
    if (edition.id.includes("lite")) return isAr ? "حجم صغير للملفات" : "Tiny direct-file build";
    return isAr ? "للكمبيوتر واللابتوب" : "For laptop & desktop";
  }
  if (edition.platform === "android") {
    if (edition.id.includes("universal")) return isAr ? "هواتف أقدم وشاشات" : "Older phones & TV";
    return isAr ? "لأغلب الهواتف" : "Most phones";
  }
  return "";
}

async function boot() {
  const root = document.getElementById("home-root");
  let state;
  try {
    [, state] = await Promise.all([
      initShell({ activeRoute: "./index.html" }),
      loadActiveEcosystemBundles({ revalidate: true }),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">${escapeHtml(COPY[getLang()].errorMsg)}</div></div>`;
    return;
  }

  let bundles = state.bundles;
  const userPlatform = detectUserPlatform();
  const defaultDevice = isMobileViewport() ? "mobile" : "desktop";
  let previewDevice = defaultDevice;
  const cardDeviceOverrides = new Map();
  let activeIdx = 0;
  let paused = false;
  let modalProductId = null;
  let modalDevice = defaultDevice;
  let autoTimer = null;

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const hasWindowsPlatform = (product) => (product.platforms || []).some((p) => p.id === "windows");
  const hasAndroidPlatform = (product) => (product.platforms || []).some((p) => p.id === "android");
  const isMobileOnlyProduct = (product) => !hasWindowsPlatform(product) && hasAndroidPlatform(product);
  const deviceBadgeLabel = (product, c) => {
    const hasWin = hasWindowsPlatform(product);
    const hasAnd = hasAndroidPlatform(product);
    return hasWin && hasAnd ? c.winAndAndroid : hasAnd ? c.androidOnly : c.winOnly;
  };

  function effectiveCardDevice(product) {
    if (isMobileOnlyProduct(product)) return "mobile";
    if (!hasMobileVisuals(product)) return "desktop";
    return cardDeviceOverrides.get(product.id) || defaultDevice;
  }

  function ensureModal() {
    let el = document.getElementById("storeQuickModal");
    if (el) return el;
    el = document.createElement("div");
    el.id = "storeQuickModal";
    el.className = "store-modal-backdrop";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.addEventListener("click", (e) => {
      if (e.target === el) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && el.classList.contains("is-open")) closeModal();
    });
    document.body.appendChild(el);
    return el;
  }

  function openModal(productId) {
    modalProductId = productId;
    const bundle = bundles.find((b) => b.product.id === productId);
    modalDevice = bundle && isMobileOnlyProduct(bundle.product)
      ? "mobile"
      : bundle && hasMobileVisuals(bundle.product)
      ? previewDevice
      : "desktop";
    paused = true;
    renderModal();
    ensureModal().classList.add("is-open");
    syncProgressBar();
  }

  function closeModal() {
    modalProductId = null;
    paused = false;
    const el = document.getElementById("storeQuickModal");
    if (el) el.classList.remove("is-open");
    restartAutoplay();
  }

  function renderModal() {
    if (!modalProductId) return;
    const el = ensureModal();
    const bundle = bundles.find((b) => b.product.id === modalProductId);
    if (!bundle) return;
    const { entry, product, releases } = bundle;
    const lang = getLang();
    const theme = getTheme();
    const c = COPY[lang];
    const displayName = productDisplayName(product, lang, entry);
    const supportsMobile = hasMobileVisuals(product);
    const isMobOnly = isMobileOnlyProduct(product);
    const canSwitch = !isMobOnly && supportsMobile;
    const activeDev = isMobOnly ? "mobile" : (supportsMobile ? modalDevice : "desktop");
    const heroSrc = activeDev === "mobile"
      ? (getMobilePromoForContext(product, theme, lang) || getHeroImageForContext(product, theme, lang))
      : getHeroImageForContext(product, theme, lang);
    const modalMobileScreen = activeDev === "mobile"
      ? getMobileScreenForContext(product, theme, lang)
      : "";
    const groups = getLatestReleasesByPlatform(product, releases);

    el.innerHTML = `
      <div class="store-modal">
        <button type="button" class="store-modal-close" aria-label="${escapeHtml(c.modalClose)}" id="storeModalCloseBtn">×</button>
        <div class="store-modal-head">
          <img src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(displayName)}" width="60" height="60" decoding="async" />
          <div>
            <h3>${escapeHtml(displayName)}</h3>
            <span>${escapeHtml(t(product.category, lang))}</span>
          </div>
        </div>
        ${canSwitch ? `
          <div class="store-modal-switch-row">
            <div class="device-switcher" role="tablist">
              <button type="button" class="device-switch-btn ${activeDev === "desktop" ? "is-active" : ""}" data-modal-dev="desktop">🖥️ ${escapeHtml(c.desktopTab)}</button>
              <button type="button" class="device-switch-btn ${activeDev === "mobile" ? "is-active" : ""}" data-modal-dev="mobile">📱 ${escapeHtml(c.mobileTab)}</button>
            </div>
          </div>` : ""}
        ${heroSrc ? `<div class="store-modal-shot ${activeDev === "mobile" ? `is-mobile-promo${modalMobileScreen ? " has-mobile-portrait" : ""}` : ""}">${activeDev === "mobile" ? renderResponsivePromoMedia({ promoSrc: heroSrc, mobileScreenSrc: modalMobileScreen, alt: `${displayName} ${activeDev}`, loading: "eager", fetchPriority: "high" }) : `<img src="${escapeHtml(optImg(heroSrc, "shot"))}" alt="${escapeHtml(displayName)} ${activeDev}" decoding="async" />`}</div>` : ""}
        <p class="store-modal-desc">${escapeHtml(t(product.longDescription, lang))}</p>
        ${(product.highlights || []).length ? `
          <ul class="store-modal-highlights">
            ${product.highlights.map((h) => `<li>${escapeHtml(t(h, lang))}</li>`).join("")}
          </ul>` : ""}
        <div style="margin-bottom:10px;font-size:14px;font-weight:800;">${escapeHtml(c.modalPickHeading)}:</div>
        ${groups.map(({ platform, items }) => `
          <div class="store-modal-dl-group">
            <h4>${escapeHtml(t(platform.label, lang))}</h4>
            <div class="store-modal-dl-grid">
              ${items.map(({ edition, release }) => {
                if (!release) return "";
                const isMatch = userPlatform && edition.platform === userPlatform;
                return `
                  <a class="store-dl-btn ${isMatch ? "is-device-match" : ""}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                    <span class="store-dl-left">
                      <span class="store-dl-ico" aria-hidden="true">${platformIcon(edition.platform)}</span>
                      <span class="store-dl-text">
                        <strong>${isMatch ? "✨ " : ""}${escapeHtml(shortEditionLabel(edition, lang))}</strong>
                        <small>${escapeHtml(shortEditionHint(edition, lang))}</small>
                      </span>
                    </span>
                    <span class="store-dl-size">${escapeHtml(release.fileSizeLabel)}</span>
                  </a>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
        <div class="store-modal-foot">
          <button type="button" class="store-btn store-btn-secondary" id="storeModalDoneBtn">${escapeHtml(c.modalClose)}</button>
          <a class="store-btn store-btn-primary" href="${escapeHtml(product.route)}">${escapeHtml(c.modalFullPage)}</a>
        </div>
      </div>
    `;

    el.querySelector("#storeModalCloseBtn").addEventListener("click", closeModal);
    el.querySelector("#storeModalDoneBtn").addEventListener("click", closeModal);
    el.querySelectorAll("[data-modal-dev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalDevice = btn.dataset.modalDev;
        renderModal();
      });
    });
  }

  function clearAutoplay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function syncProgressBar() {
    const bar = root.querySelector(".store-spotlight-progress > span");
    const spot = root.querySelector(".store-spotlight");
    if (spot) spot.classList.toggle("is-paused", paused);
    if (!bar) return;
    bar.classList.remove("is-running");
    void bar.offsetWidth;
    if (!prefersReducedMotion && bundles.length > 1) {
      bar.classList.add("is-running");
    }
  }

  function restartAutoplay() {
    clearAutoplay();
    syncProgressBar();
    if (prefersReducedMotion || bundles.length <= 1) return;
    autoTimer = setInterval(() => {
      if (paused || document.hidden) return;
      activeIdx = (activeIdx + 1) % bundles.length;
      updateSpotlightOnly();
    }, AUTOPLAY_MS);
  }

  function spotlightHtml(lang, theme) {
    const c = COPY[lang];
    const active = bundles[activeIdx] || bundles[0];
    if (!active) return "";
    const { entry, product, releases } = active;
    const displayName = productDisplayName(product, lang, entry);
    const supportsMobile = hasMobileVisuals(product);
    const isMobOnly = isMobileOnlyProduct(product);
    const canSwitch = !isMobOnly && supportsMobile;
    const activeDev = isMobOnly ? "mobile" : (supportsMobile ? previewDevice : "desktop");
    const desktopSrc = getHeroImageForContext(product, theme, lang);
    const mobilePromoSrc = (supportsMobile || isMobOnly)
      ? (getMobilePromoForContext(product, theme, lang) || desktopSrc)
      : null;
    const mobileScreenSrc = (supportsMobile || isMobOnly) ? getMobileScreenForContext(product, theme, lang) : null;

    const summaries = summarizePlatformVersions(product, releases);
    const topVer = summaries[0]?.primaryVersionLabel || summaries[0]?.versionLabel || "";
    const devText = deviceBadgeLabel(product, c);
    const modeLabel = `${theme === "light" ? "Light" : "Dark"} · ${lang === "ar" ? "عربي" : "EN"}`;

    let stageHtml = "";
    if (activeDev === "mobile" && mobilePromoSrc) {
      stageHtml = `<a class="store-spot-frame-link" href="${escapeHtml(product.route)}">${renderMobilePromoFrame({
        src: mobilePromoSrc,
        mobileScreenSrc: mobileScreenSrc || "",
        alt: `${displayName} mobile promotional preview`,
        badge: topVer ? `${c.mobileBadge} · ${topVer}` : c.mobileBadge,
        aspectClass: "store-spot-aspect",
      })}</a>`;
    } else if (desktopSrc) {
      stageHtml = `<div class="store-spot-stage-wrap">${renderDualDeviceFrame({
        title: `${displayName} — ${modeLabel}`,
        badge: topVer,
        desktopSrc,
        mobileScreenSrc: canSwitch ? mobileScreenSrc : "",
        alt: `${displayName} desktop preview`,
        phoneAlt: `${displayName} Android preview`,
        aspectClass: "store-spot-aspect",
        phoneClickAttr: canSwitch ? `data-spot-dev="mobile"` : "",
        phoneHint: c.flipToMobile,
        href: product.route,
      })}</div>`;
    }

    return `
      <div class="store-spotlight-progress" aria-hidden="true"><span></span></div>
      <div class="store-spot-top">
        <a class="store-spot-identity" href="${escapeHtml(product.route)}">
          <img class="store-spot-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(displayName)}" width="56" height="56" loading="eager" decoding="async" />
          <div>
            <span class="store-spot-kicker">${escapeHtml(t(product.category, lang))}</span>
            <h2>${escapeHtml(displayName)}</h2>
          </div>
        </a>
        <div class="store-spot-nav">
          ${canSwitch ? `
            <div class="device-switcher" role="tablist">
              <button type="button" class="device-switch-btn ${activeDev === "desktop" ? "is-active" : ""}" data-spot-dev="desktop">🖥️ ${escapeHtml(c.desktopTab)}</button>
              <button type="button" class="device-switch-btn ${activeDev === "mobile" ? "is-active" : ""}" data-spot-dev="mobile">📱 ${escapeHtml(c.mobileTab)}</button>
            </div>` : ""}
          <button type="button" class="store-nav-btn" data-spot-step="-1" aria-label="Previous">‹</button>
          <button type="button" class="store-nav-btn" data-spot-step="1" aria-label="Next">›</button>
        </div>
      </div>
      ${stageHtml}
      <div class="store-spot-footer">
        <div class="store-spot-copy">
          <p>${escapeHtml(t(product.tagline, lang))}</p>
          <div class="store-spot-chips">
            <span class="store-chip is-ok">${escapeHtml(devText)}</span>
            ${topVer ? `<span class="store-chip mono" dir="ltr">${escapeHtml(topVer)}</span>` : ""}
          </div>
        </div>
        <div class="store-spot-actions">
          <button type="button" class="store-btn store-btn-primary" data-quick-open="${escapeHtml(product.id)}">${escapeHtml(c.pickEdition)}</button>
          <a class="store-btn store-btn-secondary" href="${escapeHtml(product.route)}">${escapeHtml(c.openApp)}</a>
        </div>
      </div>
    `;
  }

  function updateSpotlightOnly() {
    const lang = getLang();
    const theme = getTheme();
    const active = bundles[activeIdx] || bundles[0];
    const spotEl = root.querySelector(".store-spotlight");
    if (spotEl && active) {
      spotEl.style.setProperty("--spot-accent", active.product.design?.accent || "#3b82f6");
      spotEl.innerHTML = spotlightHtml(lang, theme);
      bindSpotlightControls();
    }
    root.querySelectorAll(".store-dock-item").forEach((el, i) => {
      el.classList.toggle("is-active", i === activeIdx);
    });
    syncProgressBar();
  }

  function bindSpotlightControls() {
    root.querySelectorAll("[data-spot-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = Number(btn.getAttribute("data-spot-step") || 1);
        activeIdx = (activeIdx + delta + bundles.length) % bundles.length;
        updateSpotlightOnly();
        restartAutoplay();
      });
    });
    root.querySelectorAll("[data-spot-dev]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        previewDevice = btn.getAttribute("data-spot-dev");
        updateSpotlightOnly();
        restartAutoplay();
      });
    });
    root.querySelectorAll("[data-quick-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-quick-open"));
      });
    });
  }

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const c = COPY[lang];
    const arrow = lang === "ar" ? "←" : "→";
    document.title = c.pageTitle;

    const hintText = userPlatform === "android"
      ? c.deviceHintAndroid
      : userPlatform === "windows"
      ? c.deviceHintWindows
      : c.deviceHintOther;

    const activeAccent = bundles[activeIdx]?.product?.design?.accent || "#3b82f6";

    const dockHtml = bundles
      .map(({ entry, product, releases }, i) => {
        const displayName = productDisplayName(product, lang, entry);
        const summaries = summarizePlatformVersions(product, releases);
        const topVer = summaries[0]?.primaryVersionLabel || summaries[0]?.versionLabel || "";
        return `
          <a
            class="store-dock-item ${i === activeIdx ? "is-active" : ""}"
            href="${escapeHtml(product.route)}"
            data-dock-idx="${i}"
            style="--dock-accent: ${escapeHtml(product.design?.accent || "#3b82f6")};"
          >
            <img class="store-dock-icon" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(displayName)}" width="48" height="48" loading="eager" decoding="async" />
            <div class="store-dock-meta">
              <strong>${escapeHtml(displayName)}</strong>
              <span>${escapeHtml(t(product.category, lang))}</span>
            </div>
            ${topVer ? `<span class="store-dock-ver">${escapeHtml(topVer)}</span>` : ""}
          </a>
        `;
      })
      .join("");

    const cardsHtml = bundles
      .map(({ entry, product, releases }) => {
        const displayName = productDisplayName(product, lang, entry);
        const supportsMobile = hasMobileVisuals(product);
        const isMobOnly = isMobileOnlyProduct(product);
        const canSwitch = !isMobOnly && supportsMobile;
        const cardDev = effectiveCardDevice(product);
        const cardImg = cardDev === "mobile"
          ? (getMobilePromoForContext(product, theme, lang) || getHeroImageForContext(product, theme, lang))
          : getHeroImageForContext(product, theme, lang);
        const cardMobileScreen = cardDev === "mobile"
          ? getMobileScreenForContext(product, theme, lang)
          : "";
        const phonePeekSrc = canSwitch && cardDev === "desktop"
          ? getMobileScreenForContext(product, theme, lang)
          : null;

        const devLabel = deviceBadgeLabel(product, c);
        const groups = getLatestReleasesByPlatform(product, releases);
        const allEditions = groups.flatMap((g) => g.items).filter((i) => i.release);

        return `
          <article class="store-app-card" data-product-id="${escapeHtml(product.id)}" style="--card-accent: ${escapeHtml(product.design?.accent || "#3b82f6")};">
            ${cardImg ? `
              <div class="store-card-media-bar">
                ${canSwitch ? `
                  <button type="button" class="store-card-flip-btn" data-card-flip="${escapeHtml(product.id)}" aria-label="${escapeHtml(cardDev === "mobile" ? c.flipToDesktop : c.flipToMobile)}">
                    ${escapeHtml(cardDev === "mobile" ? c.flipToDesktop : c.flipToMobile)}
                  </button>` : `<span></span>`}
                <span class="store-media-badge">${escapeHtml(devLabel)}</span>
              </div>
              <div class="store-card-media-wrap">
                <a class="store-card-media ${cardDev === "mobile" ? `is-mobile-promo${cardMobileScreen ? " has-mobile-portrait" : ""}` : ""}" href="${escapeHtml(product.route)}">
                  ${cardDev === "mobile"
                    ? renderResponsivePromoMedia({ promoSrc: cardImg, mobileScreenSrc: cardMobileScreen, alt: `${displayName} ${cardDev} preview`, loading: "lazy", fetchPriority: "low" })
                    : `<img src="${escapeHtml(optImg(cardImg, "shot"))}" alt="${escapeHtml(displayName)} ${cardDev} preview" loading="lazy" decoding="async" fetchpriority="low" />`}
                </a>
                ${phonePeekSrc ? `
                  <button type="button" class="store-card-phone-peek" data-card-flip="${escapeHtml(product.id)}" title="${escapeHtml(c.flipToMobile)}" aria-label="${escapeHtml(c.flipToMobile)}">
                    <img src="${escapeHtml(optImg(phonePeekSrc, "peek"))}" alt="${escapeHtml(displayName)} mobile preview" loading="lazy" decoding="async" fetchpriority="low" />
                  </button>` : ""}
              </div>` : ""}
            <div class="store-card-body">
              <div class="store-card-head">
                <a class="store-card-logo-link" href="${escapeHtml(product.route)}">
                  <img class="store-card-logo" src="${escapeHtml(optImg(product.assets.logo, "logo"))}" alt="${escapeHtml(displayName)}" width="56" height="56" loading="lazy" decoding="async" />
                </a>
                <div class="store-card-titles">
                  <h3><a href="${escapeHtml(product.route)}">${escapeHtml(displayName)}</a></h3>
                  <span class="store-card-cat">${escapeHtml(t(product.category, lang))}</span>
                </div>
              </div>

              <p class="store-card-desc">${escapeHtml(t(product.shortDescription, lang))}</p>

              <div class="store-editions-box">
                <span class="store-editions-label">${escapeHtml(c.availableDownloads)}</span>
                <div class="store-editions-grid">
                  ${allEditions.map(({ edition, release }) => {
                    const isMatch = userPlatform && edition.platform === userPlatform;
                    return `
                      <a class="store-dl-btn ${isMatch ? "is-device-match" : ""}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(t(edition.subtitle, lang))}">
                        <span class="store-dl-left">
                          <span class="store-dl-ico" aria-hidden="true">${platformIcon(edition.platform)}</span>
                          <span class="store-dl-text">
                            <strong>${isMatch ? "✨ " : ""}${escapeHtml(shortEditionLabel(edition, lang))}</strong>
                            <small>${escapeHtml(shortEditionHint(edition, lang))}</small>
                          </span>
                        </span>
                        <span class="store-dl-size">${escapeHtml(release.fileSizeLabel)}</span>
                      </a>
                    `;
                  }).join("")}
                </div>
              </div>

              <div class="store-card-foot">
                <a class="store-card-open" href="${escapeHtml(product.route)}">
                  <span>${escapeHtml(c.openApp)}</span>
                  <span aria-hidden="true">${arrow}</span>
                </a>
                <button type="button" class="store-card-quick" data-quick-open="${escapeHtml(product.id)}">${escapeHtml(c.quickLook)}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    root.innerHTML = `
      <section class="store-hero">
        <div class="container">
          <div class="store-hero-intro">
            <span class="store-eyebrow">${escapeHtml(c.eyebrow)}</span>
            <h1>${escapeHtml(c.heroTitle)}</h1>
            <p>${escapeHtml(c.heroLead)}</p>
          </div>

          <div class="store-showcase-grid">
            <div class="store-spotlight ${paused ? "is-paused" : ""}" style="--spot-accent: ${escapeHtml(activeAccent)};">
              ${spotlightHtml(lang, theme)}
            </div>

            <aside class="store-dock" aria-label="${escapeHtml(c.dockTitle)}">
              <div class="store-dock-head">
                <span>${escapeHtml(c.dockTitle)}</span>
                <span>${escapeHtml(c.dockHint)}</span>
              </div>
              <nav class="store-dock-list" aria-label="${escapeHtml(c.dockTitle)}">${dockHtml}</nav>
            </aside>
          </div>
        </div>
      </section>

      <section class="store-trust-strip" aria-label="Benefits">
        <div class="container store-trust-grid">
          ${c.trust.map((item) => `
            <div class="store-trust-item">
              <div class="store-trust-ico" aria-hidden="true">${item.icon}</div>
              <div>
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.desc)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <section id="products" class="store-section">
        <div class="container">
          <div class="store-section-head">
            <div>
              <h2>${escapeHtml(c.shelfHeading)}</h2>
              <p>${escapeHtml(c.shelfSub)}</p>
            </div>
            <div class="store-device-hint">${escapeHtml(hintText)}</div>
          </div>
          <div class="store-cards-grid">${cardsHtml}</div>
        </div>
      </section>

      <section id="how-it-works" class="store-section">
        <div class="container">
          <div class="store-section-head">
            <div>
              <h2>${escapeHtml(c.ecoHeading)}</h2>
              <p>${escapeHtml(c.ecoSub)}</p>
            </div>
          </div>
          <div class="store-flow-grid">
            ${c.ecoSteps.map((s) => `
              <article class="store-flow-card">
                <div class="store-flow-step" aria-hidden="true">${s.icon}</div>
                <h3>${escapeHtml(s.title)}</h3>
                <p>${escapeHtml(s.desc)}</p>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    const spotEl = root.querySelector(".store-spotlight");
    if (spotEl) {
      spotEl.addEventListener("mouseenter", () => { paused = true; spotEl.classList.add("is-paused"); });
      spotEl.addEventListener("mouseleave", () => { if (!modalProductId) { paused = false; spotEl.classList.remove("is-paused"); } });
      spotEl.addEventListener("focusin", () => { paused = true; spotEl.classList.add("is-paused"); });
      spotEl.addEventListener("focusout", () => { if (!modalProductId) { paused = false; spotEl.classList.remove("is-paused"); } });
    }

    const dockEl = root.querySelector(".store-dock");
    if (dockEl) {
      dockEl.addEventListener("mouseenter", () => {
        paused = true;
        if (spotEl) spotEl.classList.add("is-paused");
      });
      dockEl.addEventListener("mouseleave", () => {
        if (!modalProductId) {
          paused = false;
          if (spotEl) spotEl.classList.remove("is-paused");
          restartAutoplay();
        }
      });
      dockEl.addEventListener("focusin", () => {
        paused = true;
        if (spotEl) spotEl.classList.add("is-paused");
      });
      dockEl.addEventListener("focusout", () => {
        if (!modalProductId) {
          paused = false;
          if (spotEl) spotEl.classList.remove("is-paused");
          restartAutoplay();
        }
      });
    }

    root.querySelectorAll("[data-dock-idx]").forEach((el) => {
      const preview = () => {
        const idx = Number(el.getAttribute("data-dock-idx") || 0);
        if (idx !== activeIdx) {
          activeIdx = idx;
          updateSpotlightOnly();
        }
      };
      el.addEventListener("mouseenter", preview);
      el.addEventListener("focus", preview);
    });

    root.querySelectorAll("[data-card-flip]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const pid = btn.getAttribute("data-card-flip");
        const targetBundle = bundles.find((b) => b.product.id === pid);
        if (!targetBundle) return;
        const next = effectiveCardDevice(targetBundle.product) === "mobile" ? "desktop" : "mobile";
        cardDeviceOverrides.set(pid, next);
        render();
      });
    });

    bindSpotlightControls();
    if (modalProductId) renderModal();
    restartAutoplay();
  }

  let oppositePreloaded = false;
  function preloadOppositeThemeImages() {
    if (oppositePreloaded || navigator.connection?.saveData) return;
    oppositePreloaded = true;
    const oppTheme = getTheme() === "dark" ? "light" : "dark";
    const lang = getLang();
    const seen = new Set();
    for (const { product } of bundles) {
      const urls = [
        optImg(getHeroImageForContext(product, oppTheme, lang), "shot"),
        hasMobileVisuals(product) ? optImg(getMobilePromoForContext(product, oppTheme, lang), "shot") : "",
      ];
      for (const u of urls) {
        if (u && !seen.has(u)) {
          seen.add(u);
          const img = new Image();
          img.decoding = "async";
          img.src = u;
        }
      }
    }
  }

  render();
  onThemeIntent(preloadOppositeThemeImages);
  onEcosystemUpdate(async () => {
    const fresh = await loadActiveEcosystemBundles();
    bundles = fresh.bundles;
    render();
  });
  onLangChange(render);
  onThemeChange(render);
}

boot();
