import {
  initShell,
  getLang,
  onLangChange,
  getTheme,
  onThemeChange,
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
  getHeroImageForTheme,
} from "../../shared/data-loader.js";

const PRODUCT_ID = "star-player";

async function boot() {
  const root = document.getElementById("star-root");
  let bundle, eco;
  try {
    await initShell({ activeProductId: PRODUCT_ID });
    [bundle, eco] = await Promise.all([
      loadProductBundle(PRODUCT_ID),
      loadActiveEcosystemBundles(),
    ]);
  } catch (err) {
    console.error(err);
    root.innerHTML = `<div class="container"><div class="shell-state-box">Failed to load Star Player data.</div></div>`;
    return;
  }

  const { product, releases } = bundle;
  let activeGalleryGroup = "desktop";

  function render() {
    const lang = getLang();
    const theme = getTheme();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const archived = (releases.releases || []).filter((r) => r.status !== "current");
    const shots = product.assets.screenshots || [];
    const heroSrc = getHeroImageForTheme(product, theme);
    const latestVer = groups.flatMap((g) => g.items).find((i) => i.release)?.release?.version || "—";

    const tabShots = shots.filter((s) => s.group === activeGalleryGroup);
    const galleryTabs = [
      { id: "desktop", label: isAr ? "كمبيوتر (Windows)" : "Desktop (Windows)" },
      { id: "mobile", label: isAr ? "الموبايل والشاشات" : "Mobile & TV" },
      { id: "android-ui", label: isAr ? "واجهات أندرويد" : "Android Screens" },
    ];

    root.innerHTML = `
      <div class="container">
        <nav class="sp-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">${isAr ? "الرئيسية" : "Home"}</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <section class="sp-hero">
          <div class="sp-hero-grid">
            <div>
              <div class="sp-identity">
                <img class="sp-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" />
                <div>
                  <span class="sp-kicker">${escapeHtml(t(product.category, lang))}</span>
                  <h1>${escapeHtml(product.name)}</h1>
                </div>
              </div>
              <p class="sp-subtitle">${escapeHtml(t(product.longDescription, lang))}</p>
              <ul class="sp-bullet-list">
                ${(product.highlights || []).map((h) => `<li>${escapeHtml(t(h, lang))}</li>`).join("")}
              </ul>
              <div class="sp-cta-group">
                <a class="sp-btn sp-btn-gold" href="#downloads">${isAr ? "مركز التحميل" : "Download Center"}</a>
                <a class="sp-btn sp-btn-outline" href="#gallery">${isAr ? "معرض الصور" : "Screenshots"}</a>
              </div>
            </div>

            ${heroSrc ? `
              <div class="sp-hero-stage" id="spHeroStage" role="button" tabindex="0">
                ${renderDeviceFrame({
                  title: `Star Player — ${theme === "light" ? "Arctic Light" : "Midnight Dark"}`,
                  badge: `v${latestVer}`,
                  src: heroSrc,
                  alt: `Star Player ${theme} preview`,
                  aspectClass: "sp-stage-aspect",
                })}
              </div>` : ""}
          </div>
        </section>

        <section id="downloads" class="sp-section">
          <div class="sp-section-head">
            <div>
              <h2>${isAr ? "مركز التحميل والإصدارات" : "Download Center & Editions"}</h2>
              <p>${isAr ? "تُعرض جميع الحزم والنسخ المتاحة حسب المنصة — اختر الأنسب لجهازك وحمّل مباشرة." : "Every available package is organized by platform with direct verified downloads."}</p>
            </div>
          </div>

          ${groups.map(({ platform, items }) => `
            <div class="sp-platform-group">
              <div class="sp-platform-header">
                <h3>${escapeHtml(t(platform.label, lang))}</h3>
                <span>${escapeHtml(t(platform.requirements, lang))}</span>
              </div>
              <div class="sp-editions-grid">
                ${items.map(({ edition, release }) => `
                  <article class="sp-edition-card ${edition.recommended ? "is-rec" : ""}">
                    <div class="sp-ed-top">
                      ${edition.badge ? `<span class="sp-ed-badge">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                      <span class="sp-ver-tag">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                    </div>
                    <h4>${escapeHtml(t(edition.name, lang))}</h4>
                    <p class="sp-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                    ${release ? `
                      <div class="sp-ed-meta">
                        <span>${escapeHtml(release.releaseDate)}</span>
                        <span>${escapeHtml(release.fileSizeLabel)}</span>
                        <span>${escapeHtml(release.fileName)}</span>
                      </div>
                      <p class="sp-ed-notes">${escapeHtml(t(release.changelog, lang))}</p>
                      <div class="sp-ed-actions">
                        <a class="sp-btn ${edition.recommended ? "sp-btn-gold" : "sp-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                          ${isAr ? "تحميل مباشر" : "Download"} (${escapeHtml(release.fileSizeLabel)})
                        </a>
                        ${renderVerifyDetails(release.sha256, lang)}
                      </div>
                    ` : ""}
                  </article>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </section>

        <section id="gallery" class="sp-section">
          <div class="sp-section-head">
            <div>
              <h2>${isAr ? "لقطات واقعية من داخل البرنامج" : "Real Screenshots & Previews"}</h2>
              <p>${isAr ? "اختر المنصة وتصفح الصور بالحجم الكامل." : "Switch platforms and click any screenshot to inspect full size."}</p>
            </div>
          </div>
          <div class="sp-tabs" role="tablist">
            ${galleryTabs.map((tab) => `
              <button type="button" class="sp-tab-btn ${activeGalleryGroup === tab.id ? "is-active" : ""}" data-tab="${tab.id}" role="tab" aria-selected="${activeGalleryGroup === tab.id}">${escapeHtml(tab.label)}</button>
            `).join("")}
          </div>
          <div class="sp-gallery-grid">
            ${tabShots.map((s, idx) => `
              <button type="button" class="sp-shot-btn" data-shot-idx="${idx}">
                ${renderDeviceFrame({
                  title: s.theme === "light" ? "Star Player · Arctic Light" : "Star Player · Dark",
                  badge: s.platform === "windows" ? "Windows" : "Android",
                  src: s.src,
                  alt: s.alt,
                  aspectClass: "sp-shot-thumb-aspect",
                })}
                <span class="sp-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "لماذا يفضل المستخدمون Star Player؟" : "Why Users Love Star Player"}</h2></div>
          </div>
          <div class="sp-features-grid">
            ${(product.features || []).map((f) => `
              <article class="sp-feat-card">
                <div class="sp-feat-icon" aria-hidden="true">${escapeHtml(f.icon || "•")}</div>
                <h3>${escapeHtml(t(f.title, lang))}</h3>
                <p>${escapeHtml(t(f.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "أهم اختصارات لوحة المفاتيح (الكمبيوتر)" : "Essential Keyboard Shortcuts (Windows PC)"}</h2></div>
          </div>
          <div class="sp-shortcuts-grid">
            ${(product.shortcuts || []).map((sc) => `
              <div class="sp-shortcut">
                <kbd class="sp-kbd">${escapeHtml(sc.key)}</kbd>
                <span>${escapeHtml(t(sc.action, lang))}</span>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2></div>
          </div>
          <div class="sp-guide-grid">
            ${(product.guideSteps || []).map((st, i) => `
              <article class="sp-step">
                <div class="sp-step-n">0${i + 1}</div>
                <h3>${escapeHtml(t(st.title, lang))}</h3>
                <p>${escapeHtml(t(st.description, lang))}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2></div>
          </div>
          <div class="sp-faq-list">
            ${(product.faqs || []).map((fq, idx) => `
              <details class="sp-faq-item" ${idx === 0 ? "open" : ""}>
                <summary>${escapeHtml(t(fq.question, lang))}</summary>
                <p>${escapeHtml(t(fq.answer, lang))}</p>
              </details>
            `).join("")}
          </div>
        </section>

        ${archived.length > 0 ? `
          <section class="sp-section">
            <details class="sp-history-box">
              <summary>${isAr ? "أرشيف الإصدارات السابقة" : "Archived Release History"} (${archived.length})</summary>
              <div class="sp-table-wrap">
                <table class="sp-history-table">
                  <thead>
                    <tr>
                      <th>${isAr ? "الإصدار" : "Version"}</th>
                      <th>${isAr ? "المنصة" : "Platform"}</th>
                      <th>${isAr ? "الملف" : "File"}</th>
                      <th>${isAr ? "التاريخ" : "Date"}</th>
                      <th>${isAr ? "الحجم" : "Size"}</th>
                      <th>${isAr ? "رابط" : "Link"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${archived.map((r) => `
                      <tr>
                        <td class="mono">v${escapeHtml(r.version)}</td>
                        <td>${escapeHtml(r.platform)}</td>
                        <td class="mono">${escapeHtml(r.fileName)}</td>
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

        <section class="sp-section">
          <div class="sp-section-head">
            <div><h2>${isAr ? "اكتشف باقي برامج DMM" : "Explore More DMM Software"}</h2></div>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    root.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGalleryGroup = btn.dataset.tab;
        render();
      });
    });

    const lbItems = tabShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(lbItems, Number(btn.dataset.shotIdx)));
    });

    const stage = root.querySelector("#spHeroStage");
    if (stage) {
      const openAll = () => {
        const allLb = shots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
        const start = Math.max(0, shots.findIndex((s) => s.src === heroSrc));
        openLightbox(allLb, start);
      };
      stage.addEventListener("click", openAll);
      stage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAll(); } });
    }
  }

  render();
  onLangChange(render);
  onThemeChange(render);
}

boot();
