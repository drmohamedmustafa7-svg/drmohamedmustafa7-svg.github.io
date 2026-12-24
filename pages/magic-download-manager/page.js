import { initShell, getLang, onLangChange, bindCopyButtons, openLightbox, renderRelatedProductsHtml } from "../../shared/shell.js";
import { loadProductBundle, loadActiveEcosystemBundles, t, escapeHtml, getLatestReleasesByPlatform } from "../../shared/data-loader.js";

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

  function render() {
    const lang = getLang();
    const isAr = lang === "ar";
    document.title = `${product.name} — ${t(product.tagline, lang)} | DMM`;

    const groups = getLatestReleasesByPlatform(product, releases);
    const allCurrent = groups.flatMap((g) => g.items);
    const shots = product.assets.screenshots || [];
    const galleryShots = shots.filter((s) => s.src !== product.assets.heroImage);
    const primaryVer = allCurrent.find((i) => i.release)?.release?.version || "—";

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
                  <strong>v${escapeHtml(primaryVer)}</strong>
                  <span>${isAr ? "أحدث إصدار" : "Latest Release"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>Win x64</strong>
                  <span>${isAr ? "Windows 10 / 11" : "Windows 10 / 11"}</span>
                </div>
                <div class="mdm-spec-cell">
                  <strong>${isAr ? "تحديث تلقائي" : "Auto-Update"}</strong>
                  <span>${isAr ? "مدمج داخل البرنامج" : "Built-in updater"}</span>
                </div>
              </div>

              <div class="mdm-cta-row">
                <a class="mdm-btn mdm-btn-emerald" href="#editions">${isAr ? "مقارنة وتحميل النسخ" : "Compare & Download"}</a>
                <a class="mdm-btn mdm-btn-outline" href="#gallery">${isAr ? "لقطات البرنامج" : "Screenshots"}</a>
              </div>
            </div>

            ${product.assets.heroImage ? `
              <div class="mdm-hero-shot" id="mdmHeroShot" role="button" tabindex="0">
                <img src="${escapeHtml(product.assets.heroImage)}" alt="Magic Download Manager Main UI" />
              </div>
            ` : ""}
          </div>
        </section>

        <section id="editions" class="mdm-section">
          <div class="mdm-section-head">
            <h2>${isAr ? "اختر النسخة المناسبة لاستخدامك" : "Choose Your Windows Edition"}</h2>
            <p>${isAr ? "كل نسخة معروضة بشكل مستقل مع حجمها الدقيق ورابط التحميل المباشر وحالة بصمة SHA-256." : "Each edition is listed separately with its exact file size, direct download URL, and honest SHA-256 status."}</p>
          </div>

          <div class="mdm-editions-grid">
            ${allCurrent.map(({ edition, release }) => {
              const edHighlights = edition.highlights ? (edition.highlights[lang] || edition.highlights.en || []) : [];
              return `
                <article class="mdm-ed-card ${edition.recommended ? "is-rec" : ""}">
                  <div class="mdm-ed-head">
                    ${edition.badge ? `<span class="mdm-badge ${edition.recommended ? "" : "is-alt"}">${escapeHtml(t(edition.badge, lang))}</span>` : `<span></span>`}
                    <span class="mdm-ver">${release ? `v${escapeHtml(release.version)}` : "—"}</span>
                  </div>
                  <h3>${escapeHtml(t(edition.name, lang))}</h3>
                  <p class="mdm-ed-sub">${escapeHtml(t(edition.subtitle, lang))}</p>
                  ${edHighlights.length ? `
                    <ul class="mdm-ed-list">
                      ${edHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                    </ul>
                  ` : ""}
                  ${release ? `
                    <div class="mdm-ed-meta">
                      <span>${escapeHtml(release.releaseDate)}</span>
                      <span>${escapeHtml(release.fileSizeLabel)}</span>
                    </div>
                    <div class="mdm-ed-foot">
                      <a class="mdm-btn ${edition.recommended ? "mdm-btn-emerald" : "mdm-btn-outline"}" href="${escapeHtml(release.downloadUrl)}" target="_blank" rel="noopener noreferrer">
                        ${isAr ? "تحميل مباشر" : "Download"} (${escapeHtml(release.fileSizeLabel)})
                      </a>
                      ${release.sha256 ? `
                        <div class="shell-hash-row">
                          <code class="shell-hash-code">SHA-256: ${escapeHtml(release.sha256)}</code>
                          <button type="button" class="shell-copy-btn" data-copy-value="${escapeHtml(release.sha256)}">${isAr ? "نسخ" : "Copy"}</button>
                        </div>
                      ` : `
                        <div class="mdm-hash-missing">${isAr ? "بصمة SHA-256 لم تُنشر رسمياً لهذا الملف بعد." : "Official SHA-256 checksum not yet published for this package."}</div>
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
            <h2>${isAr ? "لقطات من داخل Magic Download Manager" : "Screenshots"}</h2>
            <p>${isAr ? "اضغط على أي صورة لعرضها بالحجم الكامل." : "Click any screenshot to inspect full size."}</p>
          </div>
          <div class="mdm-gallery-grid">
            ${galleryShots.map((s, idx) => `
              <button type="button" class="mdm-shot-btn" data-shot-idx="${idx}">
                <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt)}" loading="lazy" />
                <span class="mdm-shot-cap">${escapeHtml(t(s.caption, lang))}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="mdm-section">
          <div class="mdm-section-head">
            <h2>${isAr ? "ماذا يوفّر لك Magic Download Manager؟" : "What Magic Download Manager Saves You"}</h2>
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
            <h2>${isAr ? "ابدأ في دقيقة واحدة" : "Get Started in a Minute"}</h2>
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
            <h2>${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2>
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
            <h2>${isAr ? "استكشف تطبيقات أخرى في المنظومة" : "More Applications in the Ecosystem"}</h2>
          </div>
          ${renderRelatedProductsHtml(eco.bundles, PRODUCT_ID, lang)}
        </section>
      </div>
    `;

    bindCopyButtons(root);

    const galleryItems = galleryShots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
    root.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(galleryItems, Number(btn.dataset.shotIdx)));
    });
    const heroShot = root.querySelector("#mdmHeroShot");
    if (heroShot) {
      const allLb = shots.map((s) => ({ src: s.src, alt: s.alt, caption: t(s.caption, lang) }));
      heroShot.addEventListener("click", () => openLightbox(allLb, 0));
      heroShot.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(allLb, 0); } });
    }
  }

  render();
  onLangChange(render);
}

boot();
