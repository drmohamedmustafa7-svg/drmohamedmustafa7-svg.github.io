import { initShell, getLang, onLangChange } from "../shared/shell.js";
import { loadActiveEcosystemBundles, t, escapeHtml, summarizePlatformVersions } from "../shared/data-loader.js";

const COPY = {
  ar: {
    pageTitle: "منظومة برامج د. محمد مصطفى (DMM) — البوابة الرسمية",
    eyebrow: "بوابة البرمجيات الرسمية والإصدارات الموثّقة",
    heroTitle: "منظومة واحدة. برمجيات مستقلة ومتقنة.",
    heroLead:
      "مجموعة من التطبيقات المتخصصة التي صُممت بعناية لتعمل بهدوء وسرعة وخصوصية كاملة على الكمبيوتر والموبايل — لكل تطبيق هويته الخاصة، وصفحته المستقلة، ودورة إصدار وتحديث تلقائي منفصلة.",
    ctaExplore: "استكشف برامجنا",
    ctaDocs: "بنية المنظومة على GitHub",
    panelTitle: "التطبيقات المسجّلة في المنظومة",
    panelLive: "محدّث ديناميكياً",
    appsHeading: "استكشف برامجنا",
    appsSub:
      "يتم جلب هذه البطاقات تلقائياً من السجل المركزي للمنظومة. افتح أي برنامج لمعاينة تفاصيله، واختيار النسخة المناسبة لجهازك، والتحقق من بصمة SHA-256.",
    statusActive: "إصدار مستقر",
    statusBeta: "تجريبي Beta",
    statusMaintenance: "صيانة",
    openPage: "استعرض الصفحة والتحميل",
    editionsAvailable: "نسخ متعددة موثّقة",
    editionSingle: "نسخة رسمية موثّقة",
    standardsHeading: "معايير الجودة والاستقلالية",
    standardsSub: "كل برنامج يتطور بحرية مع الالتزام الكامل بالخصوصية والأمان وسهولة التحديث.",
    standards: [
      {
        num: "01",
        title: "خصوصية واستقلالية",
        desc: "بياناتك وإعداداتك تبقى تحت سيطرتك، مع فصل واضح بين كل تطبيق وملفاته وإعداداته."
      },
      {
        num: "02",
        title: "تحقق SHA-256 شفاف",
        desc: "نعرض بصمات التحقق الحقيقية المنشورة لكل ملف دون أي اختلاق، لتطمئن لسلامة التحميل."
      },
      {
        num: "03",
        title: "إصدارات مستقلة لكل منصة",
        desc: "لكل تطبيق ومنصة ونسخة دورة تحديث مستقلة بدون تعارض أو طمس للإصدارات الأرشيفية."
      },
      {
        num: "04",
        title: "جاهزة للتوسّع مستقبلاً",
        desc: "انضمام أي تطبيق جديد يتم عبر السجل المركزي فيظهر تلقائياً هنا دون تعديل تصميم الرئيسية."
      }
    ],
    errorMsg: "تعذر تحميل بيانات المنظومة حالياً. يرجى تحديث الصفحة أو التحقق من الاتصال."
  },
  en: {
    pageTitle: "DMM Software Ecosystem — Official Portal",
    eyebrow: "Official Software Showcase & Verified Releases",
    heroTitle: "One Ecosystem. Independent Craft.",
    heroLead:
      "A collection of focused applications engineered for speed, privacy, and everyday calm across desktop and mobile — each with its own identity, dedicated page, and independent release lifecycle.",
    ctaExplore: "Explore Our Software",
    ctaDocs: "Ecosystem Docs on GitHub",
    panelTitle: "Registered Ecosystem Products",
    panelLive: "Registry-driven",
    appsHeading: "Explore Our Software",
    appsSub:
      "Product cards are loaded dynamically from the central registry. Open any application to inspect features, browse editions, and verify SHA-256 checksums.",
    statusActive: "Stable",
    statusBeta: "Beta",
    statusMaintenance: "Maintenance",
    openPage: "Open Product Page",
    editionsAvailable: "Verified editions",
    editionSingle: "Verified edition",
    standardsHeading: "Built for Reliability & Independence",
    standardsSub: "Every application evolves independently under shared standards for privacy, verification, and safe updates.",
    standards: [
      {
        num: "01",
        title: "Privacy & Isolation",
        desc: "Each product keeps its own configuration, data files, and design identity completely isolated."
      },
      {
        num: "02",
        title: "Transparent SHA-256",
        desc: "Only real, published checksums are shown — unavailable digests stay honestly unmarked."
      },
      {
        num: "03",
        title: "Per-Platform Releases",
        desc: "Platforms and editions version independently without overwriting or hiding older builds."
      },
      {
        num: "04",
        title: "Built to Scale",
        desc: "New applications register once in the central manifest and appear automatically here."
      }
    ],
    errorMsg: "Unable to load ecosystem registry data right now. Please refresh the page."
  }
};

function statusLabel(status, c) {
  if (status === "beta") return { text: c.statusBeta, cls: "is-beta" };
  if (status === "maintenance") return { text: c.statusMaintenance, cls: "" };
  return { text: c.statusActive, cls: "" };
}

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

  function render() {
    const lang = getLang();
    const c = COPY[lang];
    const arrow = lang === "ar" ? "←" : "→";
    document.title = c.pageTitle;
    const docsUrl = `https://github.com/${state.registry.ecosystem.repository}/tree/main/docs/product-management`;

    const dockHtml = state.bundles
      .map(({ product, releases }) => {
        const summaries = summarizePlatformVersions(product, releases);
        const topVer = summaries[0]?.versionLabel || "—";
        const platNames = summaries.map((s) => t(s.platform.shortLabel || s.platform.label, lang)).join(" · ");
        return `
          <a class="home-dock-item" href="${escapeHtml(product.route)}">
            <img class="home-dock-icon" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)}" />
            <div class="home-dock-meta">
              <strong>${escapeHtml(product.name)}</strong>
              <span>${escapeHtml(platNames)}</span>
            </div>
            <span class="home-dock-ver">${escapeHtml(topVer)}</span>
          </a>
        `;
      })
      .join("");

    const cardsHtml = state.bundles
      .map(({ entry, product, releases }) => {
        const summaries = summarizePlatformVersions(product, releases);
        const badge = statusLabel(entry.status, c);
        const currentEditionCount = Object.keys(releases.latestByEdition || {}).length;
        const editionsText = currentEditionCount === 1 ? c.editionSingle : c.editionsAvailable;

        const platChips = summaries
          .map(
            (s) => `
          <span class="home-platform-chip">
            <span>${escapeHtml(t(s.platform.shortLabel || s.platform.label, lang))}</span>
            <span class="home-platform-ver">${escapeHtml(s.versionLabel)}</span>
          </span>`
          )
          .join("");

        return `
          <article class="home-product-card" data-product-id="${escapeHtml(product.id)}" style="--card-accent: ${escapeHtml(product.design?.accent || "#1d4ed8")};">
            <div class="home-card-top-bar" aria-hidden="true"></div>
            <div class="home-card-body">
              <div class="home-card-head">
                <div class="home-card-identity">
                  <img class="home-card-logo" src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} Logo" loading="lazy" />
                  <div class="home-card-title-group">
                    <h3>${escapeHtml(product.name)}</h3>
                    <span class="home-card-cat">${escapeHtml(t(product.category, lang))}</span>
                  </div>
                </div>
                <span class="home-status-badge ${badge.cls}">${escapeHtml(badge.text)}</span>
              </div>

              <p class="home-card-desc">${escapeHtml(t(product.shortDescription, lang))}</p>

              <div class="home-platforms-row">${platChips}</div>

              <div class="home-card-footer">
                <span class="home-card-editions-label">${escapeHtml(editionsText)}</span>
                <a class="home-card-link" href="${escapeHtml(product.route)}">
                  <span>${escapeHtml(c.openPage)}</span>
                  <span aria-hidden="true">${arrow}</span>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const standardsHtml = c.standards
      .map(
        (s) => `
        <article class="home-standard-item">
          <div class="home-standard-num">${escapeHtml(s.num)}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </article>`
      )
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
              <a class="home-btn home-btn-secondary" href="${escapeHtml(docsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.ctaDocs)}</a>
            </div>
          </div>

          <aside class="home-showcase-panel" aria-label="${escapeHtml(c.panelTitle)}">
            <div class="home-panel-label">
              <span>${escapeHtml(c.panelTitle)}</span>
              <span>${escapeHtml(c.panelLive)}</span>
            </div>
            <div class="home-dock-list">${dockHtml}</div>
          </aside>
        </div>
      </section>

      <section id="products" class="home-section">
        <div class="container">
          <div class="home-section-head">
            <div>
              <h2>${escapeHtml(c.appsHeading)}</h2>
              <p>${escapeHtml(c.appsSub)}</p>
            </div>
          </div>
          <div class="home-products-grid">${cardsHtml}</div>
        </div>
      </section>

      <section id="standards" class="home-section">
        <div class="container">
          <div class="home-section-head">
            <div>
              <h2>${escapeHtml(c.standardsHeading)}</h2>
              <p>${escapeHtml(c.standardsSub)}</p>
            </div>
          </div>
          <div class="home-standards-grid">${standardsHtml}</div>
        </div>
      </section>
    `;
  }

  render();
  onLangChange(render);
}

boot();
