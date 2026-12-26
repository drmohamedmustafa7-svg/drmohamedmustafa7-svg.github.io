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
  getScreenshotsForContext,
} from "../../shared/data-loader.js";

const PRODUCT_ID = "rarify";
const ASSET_REV = "20261226-1";
const bust = (url) => (url ? `${url}${url.includes("?") ? "&" : "?"}v=${ASSET_REV}` : "");

function renderWin11Frame({ logoSrc, title, badge = "", src, alt, aspectClass = "" }) {
  return `
    <div class="rf-win-frame">
      <div class="rf-win-bar">
        <div class="rf-win-left">
          <img class="rf-win-ico" src="${escapeHtml(logoSrc)}" alt="" />
          <span class="rf-win-title">${escapeHtml(title)}</span>
          ${badge ? `<span class="rf-win-badge">${escapeHtml(badge)}</span>` : ""}
        </div>
        <div class="rf-win-controls" aria-hidden="true">
          <span>&#x2500;</span>
          <span class="is-sq">&#x25A1;</span>
          <span class="is-x">&#x00D7;</span>
        </div>
      </div>
      <div class="rf-win-body ${escapeHtml(aspectClass)}">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" />
      </div>
    </div>
  `;
}

function formatArchivedPlatform(r, isAr) {
  const ed = r.edition || "";
  if (r.platform === "android") {
    return isAr ? "أندرويد — APK" : "Android — APK";
  }
  if (ed.includes("portable")) {
    return isAr ? "ويندوز — محمولة" : "Windows — Portable";
  }
  if (ed.includes("setup")) {
    return isAr ? "ويندوز — مثبّت" : "Windows — Setup";
  }
  return r.platform === "windows" ? (isAr ? "ويندوز" : "Windows") : r.platform;
}

function buildFormatRows(isAr) {
  return [
    {
      fmt: "7z",
      create: { ok: true, label: isAr ? "مدعوم" : "Supported" },
      extract: { ok: true, label: isAr ? "مدعوم" : "Supported" },
      crypto: { ok: true, label: "AES-256" },
      headers: { ok: true, label: isAr ? "إخفاء الأسماء" : "Hidden Names" },
      note: isAr
        ? "أفضل ضغط وخصوصية كاملة لإخفاء أسماء الملفات"
        : "Best ratio and full filename privacy",
    },
    {
      fmt: "ZIP",
      create: { ok: true, label: isAr ? "مدعوم" : "Supported" },
      extract: { ok: true, label: isAr ? "مدعوم" : "Supported" },
      crypto: { ok: true, label: "AES-256" },
      headers: { ok: false, warn: true, label: isAr ? "ظاهرة (تحويل لـ 7z)" : "Visible (7z switch)" },
      note: isAr
        ? "أوسع توافق مع تنبيه ذكي للتحويل إلى 7z"
        : "Widest compatibility with 1-click 7z guard",
    },
    {
      fmt: "TAR.ZST / GZ / XZ / BZ2",
      create: { ok: true, label: isAr ? "مدعوم" : "Supported" },
      extract: { ok: true, label: isAr ? "مدعوم" : "Supported" },
      crypto: { neutral: true, label: "—" },
      headers: { neutral: true, label: isAr ? "تدفق برام ثابت" : "Bounded Streaming" },
      note: isAr
        ? "سرعة عالية واستهلاك ذاكرة منخفض للأرشيفات الضخمة"
        : "High-speed low-RAM streaming for large archives",
    },
    {
      fmt: "RAR / RAR5",
      create: { ok: false, label: isAr ? "غير متاح" : "Read-only" },
      extract: { ok: true, label: isAr ? "قراءة وفك واختبار" : "Read, Test & Extract" },
      crypto: { ok: true, label: isAr ? "محمية ومقسمة" : "Encrypted & Split" },
      headers: { neutral: true, label: isAr ? "رخصة UnRAR" : "UnRAR License" },
      note: isAr
        ? "التزام كامل برخصة UnRAR الرسمية"
        : "Strict UnRAR license compliance",
    },
  ];
}

function renderStatusCell(cell) {
  if (cell.warn) return `<span class="rf-mat-pill is-warn">⚠ ${escapeHtml(cell.label)}</span>`;
  if (cell.neutral) return `<span class="rf-mat-pill is-neutral">${escapeHtml(cell.label)}</span>`;
  if (cell.ok) return `<span class="rf-mat-pill is-ok">✓ ${escapeHtml(cell.label)}</span>`;
  return `<span class="rf-mat-pill is-no">✕ ${escapeHtml(cell.label)}</span>`;
}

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
    const currentReleases = (releases.releases || []).filter((r) => r.status === "current");
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
    const benefits = product.quickBenefits || [];
    const highlights = product.highlights || [];
    const badges = product.badges || [];
    const desktopSrc = getHeroImageForContext(product, theme, lang);
    const mobilePromoSrc = getMobilePromoForContext(product, theme, lang);
    const allShots = product.assets.screenshots || [];
    const logoUrl = bust(product.assets.logo);

    let visibleShots = allShots;
    if (galleryMode === "match") {
      visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: false });
    } else if (galleryMode === "mobile") {
      visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: true }).filter((s) => s.group === "mobile");
    } else if (galleryMode === "desktop") {
      visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: true }).filter((s) => s.group === "desktop");
    }

    const latestRel = groups.flatMap((g) => g.items).find((i) => i.release)?.release;
    const latestVer = latestRel?.version || "—";
    const latestDate = latestRel?.releaseDate || "";
    const modeTitle = theme === "light" ? (isAr ? "فاتح" : "Light") : (isAr ? "داكن" : "Dark");
    const activeHeroSrc = previewDevice === "mobile" ? mobilePromoSrc : desktopSrc;

    // Deduplicate current release notes for What's New card
    const winSetupNote = currentReleases.find((r) => r.edition === "windows-setup") || currentReleases.find((r) => r.platform === "windows");
    const androidNote = currentReleases.find((r) => r.platform === "android");
    const whatsNewItems = [
      winSetupNote ? { icon: "🖥️", label: isAr ? "ويندوز (مثبّت / محمولة)" : "Windows (Setup / Portable)", text: t(winSetupNote.changelog, lang) } : null,
      androidNote ? { icon: "📱", label: isAr ? "أندرويد (ARM64)" : "Android (ARM64)", text: t(androidNote.changelog, lang) } : null,
    ].filter((item) => item && item.text);

    const formatRows = buildFormatRows(isAr);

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
                <img class="rf-logo" src="${escapeHtml(logoUrl)}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="rf-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <div class="rf-title-row">
                    <h1>${escapeHtml(product.name)}</h1>
                    ${latestVer !== "—" ? `<span class="rf-hero-ver" dir="ltr">v${escapeHtml(latestVer)}</span>` : ""}
                  </div>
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
              <div class="rf-switcher-row">
                <div class="device-switcher" role="tablist">
                  <button type="button" class="device-switch-btn ${previewDevice === "desktop" ? "is-active" : ""}" data-hero-dev="desktop">🖥️ ${isAr ? "الكمبيوتر" : "Desktop"}</button>
                  <button type="button" class="device-switch-btn ${previewDevice === "mobile" ? "is-active" : ""}" data-hero-dev="mobile">📱 ${isAr ? "الموبايل" : "Mobile"}</button>
                </div>
              </div>
              ${previewDevice === "mobile" && mobilePromoSrc ? `
                <div class="rf-hero-stage" id="rfHeroStage" role="button" tabindex="0">
                  <div class="rf-promo-card rf-stage-aspect">
                    <img src="${escapeHtml(bust(mobilePromoSrc))}" alt="Rarify Android interface ${escapeHtml(theme)}" />
                  </div>
                </div>
              ` : desktopSrc ? `
                <div class="rf-hero-stage" id="rfHeroStage" role="button" tabindex="0">
                  ${renderWin11Frame({
                    logoSrc: logoUrl,
                    title: "Rarify",
                    badge: latestVer !== "—" ? `v${latestVer}` : "",
                    src: bust(desktopSrc),
                    alt: `Rarify Windows desktop ${theme} interface`,
                    aspectClass: "rf-stage-aspect",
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
              <a class="rf-jump-link" href="#win-editions">🧪 ${isAr ? "انتقل لمختبر مقارنة نسخ الويندوز (1 · 2 · 3) ↓" : "Jump to Windows Native Comparison Lab (1 · 2 · 3) ↓"}</a>
            </div>
          </div>

          ${groups.map(({ platform, items }) => {
            const isMatch = userPlatform && platform.id === userPlatform;
            return `
              <div class="rf-platform-block">
                <div class="rf-platform-head">
                  <h3>${escapeHtml(t(platform.label, lang))} ${isMatch ? `<span class="rf-ed-badge rf-match-pill">✨ ${isAr ? "مناسبة لجهازك الحالي" : "For your device"}</span>` : ""}</h3>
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
                              <span>${icon} ${escapeHtml(btnPrefix)}</span>
                              <span class="rf-btn-size" dir="ltr">(${escapeHtml(release.fileSizeLabel)})</span>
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

          ${whatsNewItems.length ? `
            <article class="rf-whats-new">
              <div class="rf-wn-head">
                <div class="rf-wn-title">
                  <span class="rf-wn-pill">✨ ${isAr ? "جديد الإصدار" : "What's New"}</span>
                  <h3 dir="ltr">v${escapeHtml(latestVer)}</h3>
                </div>
                ${latestDate ? `<span class="rf-wn-date mono" dir="ltr">${escapeHtml(latestDate)}</span>` : ""}
              </div>
              <div class="rf-wn-grid">
                ${whatsNewItems.map((item) => `
                  <div class="rf-wn-item">
                    <strong>${item.icon} ${escapeHtml(item.label)}</strong>
                    <p>${escapeHtml(item.text)}</p>
                  </div>
                `).join("")}
              </div>
            </article>
          ` : ""}

          <div id="win-editions" class="rf-compare-lab">
            <div class="rf-compare-head">
              <div>
                <h3>🧪 ${isAr ? "مختبر تجربة ومقارنة نسخ الويندوز (1 · 2 · 3)" : "Windows Native Comparison Lab (Editions 1 · 2 · 3)"}</h3>
                <p>${isAr ? "جميع هذه النسخ مبنية بنفس محرك Rust (open-archiver-core) لتجربتها جنباً إلى جنب ومقارنة الحجم وسرعة التشغيل وشكل الواجهة على ويندوز 64-بت." : "All builds share the same Rust archive core (open-archiver-core) so you can compare download size, startup speed, and UI side by side on 64-bit Windows."}</p>
              </div>
              <span class="rf-compare-pill">${isAr ? "نسخ مقارنة وتجربة · Windows x64" : "Side-by-Side Test · Windows x64"}</span>
            </div>
            <div class="rf-compare-grid">
              <article class="rf-compare-card is-official">
                <div class="rf-compare-card-top">
                  <span class="rf-compare-num">${isAr ? "نسخة 1 · الأساسية" : "Edition 1 · Official"}</span>
                  <span class="rf-ver" dir="ltr">v1.1.5</span>
                </div>
                <h4>Flutter + Rust DLL</h4>
                <p class="rf-compare-desc">${isAr ? "الواجهة الكاملة الحالية (الأيقونة الحمراء، بسيط ومزدوج، كليك يمين، ثيم ولغة النظام، والتحقق من التحديثات)." : "Full current UI (Red-Front icon, Simple & Dual-Pane, Explorer menu, auto theme/language, Check for Updates)."}</p>
                <div class="rf-compare-stats">
                  <div class="rf-compare-stat"><span>${isAr ? "حجم الـ ZIP" : "ZIP Size"}</span><strong dir="ltr">14.82 MB</strong></div>
                  <div class="rf-compare-stat"><span>${isAr ? "بعد الفك" : "Unpacked"}</span><strong dir="ltr">34.40 MB · 18</strong></div>
                </div>
                <div class="rf-compare-card-foot">
                  <a class="rf-btn rf-btn-primary" href="https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/rarify-v1.1.5/Rarify_v1.1.5_Portable.zip" target="_blank" rel="noopener noreferrer">
                    <span>🖥️ ${isAr ? "تحميل نسخة 1" : "Download Edition 1"}</span>
                    <span class="rf-btn-size" dir="ltr">(14.82 MB)</span>
                  </a>
                  ${renderVerifyDetails("6015068d6a10841a94064159dfd1c5229e00f0a9fd3122e8199a1b541d5b4bd6", lang, { fileName: "Rarify_v1.1.5_Portable.zip", releaseDate: "2026-12-26" })}
                </div>
              </article>

              <article class="rf-compare-card is-test">
                <div class="rf-compare-card-top">
                  <span class="rf-compare-num">${isAr ? "نسخة 2 · Rust أصلية" : "Edition 2 · Pure Rust Win32"}</span>
                  <span class="rf-ver" dir="ltr">v1.1.5</span>
                </div>
                <h4>Pure Rust Win32 (.exe)</h4>
                <p class="rf-compare-desc">${isAr ? "ملف تنفيذي واحد مستقل تماماً بالأيقونة الحمراء بدون أي DLLs خارجية — أخف حجم وأسرع إقلاع." : "Single standalone EXE with Red-Front icon and zero external DLLs — smallest footprint."}</p>
                <div class="rf-compare-stats">
                  <div class="rf-compare-stat"><span>${isAr ? "حجم الـ ZIP" : "ZIP Size"}</span><strong dir="ltr">1.82 MB</strong></div>
                  <div class="rf-compare-stat"><span>${isAr ? "بعد الفك" : "Unpacked"}</span><strong dir="ltr">4.02 MB · 3</strong></div>
                </div>
                <div class="rf-compare-card-foot">
                  <a class="rf-btn rf-btn-outline" href="https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/rarify-win-editions-test/Rarify_Edition2_Rust_Win32_x64.zip" target="_blank" rel="noopener noreferrer">
                    <span>⚡ ${isAr ? "تحميل نسخة 2" : "Download Edition 2"}</span>
                    <span class="rf-btn-size" dir="ltr">(1.82 MB)</span>
                  </a>
                  ${renderVerifyDetails("35a27e4aff87f39833af0ddfc66d0298ed62777a7728cf0ae2f7d429d79fb2b9", lang, { fileName: "Rarify_Edition2_Rust_Win32_x64.zip", releaseDate: "2026-12-26" })}
                </div>
              </article>

              <article class="rf-compare-card is-test">
                <div class="rf-compare-card-top">
                  <span class="rf-compare-num">${isAr ? "نسخة 3 · C++20 أصلية" : "Edition 3 · C++20 Win32"}</span>
                  <span class="rf-ver" dir="ltr">v1.1.5</span>
                </div>
                <h4>C++20 Win32 + Core DLL</h4>
                <p class="rf-compare-desc">${isAr ? "واجهة C++20 Win32 أصلية خفيفة جداً بالأيقونة الحمراء (ملف exe نحو 683 KB) متصلة بمحرك open_archiver_core.dll." : "Lightweight native C++20 Win32 GUI with Red-Front icon (~683 KB EXE) linked to open_archiver_core.dll."}</p>
                <div class="rf-compare-stats">
                  <div class="rf-compare-stat"><span>${isAr ? "حجم الـ ZIP" : "ZIP Size"}</span><strong dir="ltr">2.63 MB</strong></div>
                  <div class="rf-compare-stat"><span>${isAr ? "بعد الفك" : "Unpacked"}</span><strong dir="ltr">6.05 MB · 4</strong></div>
                </div>
                <div class="rf-compare-card-foot">
                  <a class="rf-btn rf-btn-outline" href="https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/rarify-win-editions-test/Rarify_Edition3_Cpp_Win32_x64.zip" target="_blank" rel="noopener noreferrer">
                    <span>⚙️ ${isAr ? "تحميل نسخة 3" : "Download Edition 3"}</span>
                    <span class="rf-btn-size" dir="ltr">(2.63 MB)</span>
                  </a>
                  ${renderVerifyDetails("1920c66ae5fe9111233ab6de65ff67402c25ac529a3b644b8ba41fe173b32a73", lang, { fileName: "Rarify_Edition3_Cpp_Win32_x64.zip", releaseDate: "2026-12-26" })}
                </div>
              </article>
            </div>
            <div class="rf-compare-note">
              <span>${isAr ? "صفحة الإصدار التجريبي على GitHub (تشمل ملف SHA256SUMS):" : "GitHub Pre-release page (includes SHA256SUMS file):"}</span>
              <a href="https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/tag/rarify-win-editions-test" target="_blank" rel="noopener noreferrer" dir="ltr">rarify-win-editions-test ↗</a>
            </div>
          </div>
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
              <button type="button" class="rf-shot-btn" data-shot-idx="${idx}">
                ${isPromo
                  ? `<div class="rf-shot-media rf-stage-aspect"><img src="${escapeHtml(bust(s.src))}" alt="${escapeHtml(s.alt)}" /></div>`
                  : renderWin11Frame({
                      logoSrc: logoUrl,
                      title: `Rarify · ${themeLabel}`,
                      badge: isAr ? "ويندوز" : "Windows",
                      src: bust(s.src),
                      alt: s.alt,
                      aspectClass: "rf-stage-aspect",
                    })}
                <div class="rf-shot-meta">
                  <div class="rf-shot-chips">
                    <span class="rf-shot-chip">${escapeHtml(devLabel)}</span>
                    <span class="rf-shot-chip is-muted">${escapeHtml(themeLabel)}</span>
                  </div>
                  <span class="rf-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
                </div>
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

        <section id="formats" class="rf-section">
          <div class="rf-section-head">
            <div>
              <h2>${isAr ? "الصيغ المدعومة ومستوى التشفير" : "Supported Formats & Encryption Matrix"}</h2>
              <p>${isAr ? "مقارنة واضحة لقدرات الإنشاء والفك والتشفير وحماية أسماء الملفات لكل صيغة." : "Clear breakdown of create, extract, encryption, and header privacy support per format."}</p>
            </div>
          </div>
          <div class="rf-matrix-wrap">
            <table class="rf-matrix-table">
              <thead>
                <tr>
                  <th>${isAr ? "الصيغة" : "Format"}</th>
                  <th>${isAr ? "إنشاء" : "Create"}</th>
                  <th>${isAr ? "فك واختبار" : "Extract & Test"}</th>
                  <th>${isAr ? "التشفير" : "Encryption"}</th>
                  <th>${isAr ? "الخصوصية / الملاحظات" : "Headers / Notes"}</th>
                </tr>
              </thead>
              <tbody>
                ${formatRows.map((row) => `
                  <tr>
                    <td><strong class="mono" dir="ltr">${escapeHtml(row.fmt)}</strong></td>
                    <td>${renderStatusCell(row.create)}</td>
                    <td>${renderStatusCell(row.extract)}</td>
                    <td>${renderStatusCell(row.crypto)}</td>
                    <td>${renderStatusCell(row.headers)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="rf-matrix-cards">
            ${formatRows.map((row) => `
              <article class="rf-matrix-card">
                <div class="rf-matrix-card-head">
                  <strong class="mono" dir="ltr">${escapeHtml(row.fmt)}</strong>
                  ${renderStatusCell(row.crypto)}
                </div>
                <p>${escapeHtml(row.note)}</p>
                <div class="rf-matrix-card-grid">
                  <div><span>${isAr ? "إنشاء:" : "Create:"}</span> ${renderStatusCell(row.create)}</div>
                  <div><span>${isAr ? "فك واختبار:" : "Extract:"}</span> ${renderStatusCell(row.extract)}</div>
                  <div class="is-full"><span>${isAr ? "الخصوصية:" : "Headers:"}</span> ${renderStatusCell(row.headers)}</div>
                </div>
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
                      <th>${isAr ? "النسخة" : "Edition"}</th>
                      <th>${isAr ? "التاريخ" : "Date"}</th>
                      <th>${isAr ? "الحجم" : "Size"}</th>
                      <th>${isAr ? "رابط" : "Link"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${archived.map((r) => `
                      <tr>
                        <td class="mono" dir="ltr">v${escapeHtml(r.version)}</td>
                        <td>${platformIcon(r.platform)} ${escapeHtml(formatArchivedPlatform(r, isAr))}</td>
                        <td class="mono" dir="ltr">${escapeHtml(r.releaseDate)}</td>
                        <td class="mono" dir="ltr">${escapeHtml(r.fileSizeLabel)}</td>
                        <td><a href="${escapeHtml(r.downloadUrl)}" target="_blank" rel="noopener noreferrer">${isAr ? "تحميل" : "Download"}</a></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
              <div class="rf-history-cards">
                ${archived.map((r) => `
                  <div class="rf-history-card">
                    <div class="rf-history-card-top">
                      <span class="mono rf-ver" dir="ltr">v${escapeHtml(r.version)}</span>
                      <span class="mono rf-hist-date" dir="ltr">${escapeHtml(r.releaseDate)}</span>
                    </div>
                    <div class="rf-history-card-mid">
                      <span>${platformIcon(r.platform)} ${escapeHtml(formatArchivedPlatform(r, isAr))}</span>
                      <span class="mono" dir="ltr">${escapeHtml(r.fileSizeLabel)}</span>
                    </div>
                    <a class="rf-hist-dl" href="${escapeHtml(r.downloadUrl)}" target="_blank" rel="noopener noreferrer">${isAr ? "تحميل الملف" : "Download"}</a>
                  </div>
                `).join("")}
              </div>
            </details>
          </section>
        ` : ""}

        <section class="rf-section">
          <div class="rf-section-head">
            <div><h2>${isAr ? "برامج تانية من منظومة DMM" : "More DMM Ecosystem Apps"}</h2></div>
          </div>
          <div class="rf-related-wrap">
            ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
          </div>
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
