import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
  detectUserPlatform,
  platformIcon,
  bindCopyButtons,
  openLightbox,
  renderDeviceFrame,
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
  getScreenshotsForContext,
} from "../../shared/data-loader.js";

const PRODUCT_ID = "magic-download-manager";

async function boot() {
  const root = document.getElementById("mdm-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Magic Download Manager data.</div></div>`;
    return;
  }

  const { product, releases } = bundle;
  const userPlatform = detectUserPlatform();
  let showAllShots = false;

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const allCurrent = groups.flatMap((g) => g.items);
    const heroSrc = getHeroImageForContext(product, theme, lang);
    const visibleShots = getScreenshotsForContext(product, theme, lang, { includeAll: showAllShots });
    const allShots = product.assets.screenshots || [];
    const primaryVer = allCurrent.find((i) => i.release)?.release?.version || "—";
    const modeTitle = `${theme === "light" ? "Light" : "Dark"} · ${isAr ? "عربي" : "EN"}`;

    root.innerHTML = `
      <div class="container">
        <nav class="mdm-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="mdm-hero">
          <div class="mdm-hero-grid">
            <div>
              <div class="mdm-brand-row">
                <img class="mdm-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="mdm-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="mdm-lead">${escapeHtml(t(product.longDescription, lang))}</p>

              <div class="mdm-spec-strip">
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "سرعة عالية" : "Faster"}</strong>
                  <span>${isAr ? "أقل وقت انتظار" : "Less waiting time"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "استكمال ذكي" : "Auto-Resume"}</strong>
                  <span>${isAr ? "لو النت فصل" : "When Wi-Fi drops"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "خفيف جداً" : "Super Light"}</strong>
                  <span>${isAr ? "للكمبيوتر ويندوز" : "Windows PC only"}</span>
                </div>
              </div>

              <div class="mdm-cta-row">
                <a class="mdm-btn mdm-btn-emerald" href="#editions">${isAr ? "اختار نسختك للكمبيوتر" : "Choose Windows Edition"}</a>
                <a class="mdm-btn mdm-btn-outline" href="#gallery">${isAr ? "شاهد صور البرنامج" : "Screenshots"}</a>
              </div>
            </div>

            ${heroSrc ? `
              <div class="mdm-hero-stage" id="mdmHeroShot" role="button" tabindex="0">
                ${renderDeviceFrame({
                  title: `Magic Download Manager — ${modeTitle}`,
                  badge: `v${primaryVer}`,
                  src: heroSrc,
                  alt: `Magic Download Manager ${theme} ${lang} preview`,
                  aspectClass: "mdm-stage-aspect",
                })}
              </div>` : ""}
          </div>
        </section>

        <section id="editions" class="mdm-section">
          <div class="mdm-section-head">
            <div>
              <h2>${isAr ? "🖥️ للكمبيوتر (ويندوز فقط) — اختر النسخة المناسبة" : "🖥️ Windows PC Only — Choose Your Edition"}</h2>
              <p>${isAr ? "تنبيه مهم: هذا البرنامج يعمل على الكمبيوتر واللابتوب (ويندوز) فقط ولا توجد نسخة للموبايل حالياً." : "Heads up: this app runs on Windows PCs and laptops only — there is no mobile version right now."}</p>
            </div>
          </div>

          ${userPlatform === "android" ? `
            <div class="mdm-hash-missing" style="margin-bottom:18px;font-size:13.5px;">
              📱 ${isAr ? "أنت تتصفح من موبايل أندرويد حالياً — هذه الملفات للكمبيوتر ويندوز فقط ولن تعمل على هاتفك." : "You appear to be on Android — these downloads are strictly for Windows PCs and will not run on your phone."}
            </div>` : ""}

          <div class="mdm-editions-grid">
            ${allCurrent.map(({ edition, release }) => {
              const edHighlights = edition.highlights ? (edition.highlights[lang] || edition.highlights.en || []) : [];
              return `
                <article class="mdm-ed-card ${edition.recommended ? "is-rec" : ""}">
                  <div class="mdm-ed-head">
                    ${edition.badge ? `<span class="mdm-badge ${edition.recommended ? "" : "is-alt"}">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                    <span class="mdm-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                  </div>
                  <h3>${platformIcon(edition.platform)} ${escapeHtml(t(edition.name, lang))}</h3>
                  <p class="mdm-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                  ${edHighlights.length ? `
                    <ul class="mdm-ed-list">
                      ${edHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                    </ul>
                  ` : ""}
                  ${release ? `
                    <div class="mdm-ed-meta">
                      <span>${escapeHtml(release.fileSizeLabel)}</span>
                      <span>${escapeHtml(release.releaseDate)}</span>
                    </div>
                    <div class="mdm-ed-foot">
                      <a class="mdm-btn ${edition.recommended ? "mdm-btn-emerald" : "mdm-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                        🖥️ ${isAr ? "تحميل للكمبيوتر ويندوز" : "Download for Windows"} (${escapeHtml(release.fileSizeLabel)})
                      </a>
                      ${release.sha256 ? renderVerifyDetails(release.sha256, lang, { fileName: release.fileName, releaseDate: release.releaseDate }) : `
                        <div class="mdm-hash-missing">${isAr ? "ملف مباشر — رمز التحقق غير منشور لهذه النسخة بعد." : "Direct download — safety checksum not yet published for this file."}</div>
                      `}
                    </div>
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>
        </section>

        <section id="gallery" class="mdm-section">
          <div class="mdm-section-head">
            <div>
              <h2>${isAr ? "لقطات حقيقية من داخل البرنامج" : "Real Screenshots"}</h2>
              <p>${isAr ? "الصور بتتبدل تلقائياً مع الوضع (فاتح/داكن) واللغة (عربي/إنجليزي)." : "Screenshots automatically swap to match your active theme and language."}</p>
            </div>
            <div class="mdm-filter-pills" role="tablist">
              <button type="button" class="mdm-filter-btn ${!showAllShots ? "is-active" : ""}" data-gallery-mode="match">${isAr ? "الوضع واللغة الحالية" : "Current View"}</button>
              <button type="button" class="mdm-filter-btn ${showAllShots ? "is-active" : ""}" data-gallery-mode="all">${isAr ? "كل الصور" : "All Screenshots"}</button>
            </div>
          </div>
          <div class="mdm-gallery-grid">
            ${visibleShots.map((s, idx) => `
              <button type="button" class="mdm-shot-btn" data-shot-idx="${idx}">
                ${renderDeviceFrame({
                  title: `MDM · ${s.theme === "light" ? "Light" : "Dark"}${s.lang && s.lang !== "any" ? ` · ${s.lang === "en" ? "EN" : "عربي"}` : ""}`,
                  badge: "Windows",
                  src: s.src,
                  alt: s.alt,
                  aspectClass: "mdm-stage-aspect",
                })}
                <span class="mdm-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "هيوفر عليك إيه كل يوم؟" : "What It Saves You Every Day"}</h2></div>
          </div>
          <div class="mdm-feat-grid">
            ${(product.features || []).map((f) => `
              <article class="mdm-feat-card">
                <div class="mdm-feat-icon" aria-hidden="true">${escapeHtml(f.icon || "•")}</div>
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2></div>
          </div>
          <div class="mdm-guide-grid">
            ${(product.guideSteps || []).map((st, i) => `
              <article class="mdm-step">
                <div class="mdm-step-num">0${i + 1}</div>
                <h3>${escapeHtml(t(st.title, lang))}</h3>
                <p>${escapeHtml(t(st.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "أسئلة تهمك قبل التحميل" : "Helpful Questions"}</h2></div>
          </div>
          <div class="mdm-faq-list">
            ${(product.faqs || []).map((fq, i) => `
              <details class="mdm-faq-item" ${i === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <div><h2>${isAr ? "تطبيقات تانية هتعجبك" : "More Helpful DMM Apps"}</h2></div>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    root.querySelectorAll("[data-gallery-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showAllShots = btn.dataset.galleryMode === "all";
        render();
      });
    });

    const lbItems = visibleShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(lbItems, Number(btn.dataset.shotIdx)));
    });
    const heroShot = root.querySelector("#mdmHeroShot");
    if (heroShot) {
      const openAll = () => {
        const allLb = allShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, allShots.findIndex((s) => s.src === heroSrc));
        openLightbox(allLb, start);
      };
      heroShot.addEventListener("click", openAll);
      heroShot.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
    }
  }

  render();
  onLangChange(render);
  onThemeChange(render);
}

boot();
