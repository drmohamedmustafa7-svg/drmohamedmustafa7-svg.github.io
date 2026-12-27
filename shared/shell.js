/**
 * Shared Ecosystem Shell: unified Light/Dark theme state, dynamic nav from registry,
 * bilingual AR/EN (RTL/LTR) switcher, clipboard copy, toast, and lightbox.
 */
import { loadRegistry, t, escapeHtml, productDisplayName } from "./data-loader.js?v=6";

const LANG_KEY = "dmm_lang";
const THEME_KEY = "dmm_theme";

const langListeners = new Set();
const themeListeners = new Set();

let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";
let currentTheme = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";

export function getLang() {
  return currentLang;
}

export function onLangChange(fn) {
  langListeners.add(fn);
  return () => langListeners.delete(fn);
}

export function setLang(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  for (const fn of langListeners) fn(currentLang);
}

export function getTheme() {
  return currentTheme;
}

export function onThemeChange(fn) {
  themeListeners.add(fn);
  return () => themeListeners.delete(fn);
}

export function setTheme(theme) {
  currentTheme = theme === "light" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, currentTheme);
  document.documentElement.dataset.theme = currentTheme;
  for (const fn of themeListeners) fn(currentTheme);
}

let toastTimer = null;
export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

export function bindCopyButtons(container = document) {
  container.querySelectorAll("[data-copy-value]").forEach((btn) => {
    if (btn.dataset.copyBound) return;
    btn.dataset.copyBound = "1";
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy-value") || "";
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(currentLang === "ar" ? "تم نسخ بصمة التحقق!" : "Checksum copied!");
    });
  });
}

let lightboxState = { items: [], idx: 0, el: null };

function ensureLightbox() {
  if (lightboxState.el) return lightboxState.el;
  const el = document.createElement("div");
  el.className = "shell-lightbox";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.innerHTML = `
    <button type="button" class="shell-lightbox-close" aria-label="Close">×</button>
    <button type="button" class="shell-lightbox-prev" aria-label="Previous">‹</button>
    <figure class="shell-lightbox-figure">
      <img class="shell-lightbox-img" src="" alt="" />
      <figcaption class="shell-lightbox-cap"></figcaption>
    </figure>
    <button type="button" class="shell-lightbox-next" aria-label="Next">›</button>
  `;
  document.body.appendChild(el);
  el.querySelector(".shell-lightbox-close").addEventListener("click", closeLightbox);
  el.querySelector(".shell-lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  el.querySelector(".shell-lightbox-next").addEventListener("click", () => stepLightbox(1));
  el.addEventListener("click", (e) => {
    if (e.target === el) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!el.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(currentLang === "ar" ? 1 : -1);
    if (e.key === "ArrowRight") stepLightbox(currentLang === "ar" ? -1 : 1);
  });
  lightboxState.el = el;
  return el;
}

function renderLightboxFrame() {
  const el = ensureLightbox();
  const item = lightboxState.items[lightboxState.idx];
  if (!item) return;
  const img = el.querySelector(".shell-lightbox-img");
  const cap = el.querySelector(".shell-lightbox-cap");
  img.src = item.src;
  img.alt = item.alt || "";
  cap.textContent = item.caption || "";
  const showNav = lightboxState.items.length > 1;
  el.querySelector(".shell-lightbox-prev").style.display = showNav ? "grid" : "none";
  el.querySelector(".shell-lightbox-next").style.display = showNav ? "grid" : "none";
}

function stepLightbox(delta) {
  const len = lightboxState.items.length;
  if (!len) return;
  lightboxState.idx = (lightboxState.idx + delta + len) % len;
  renderLightboxFrame();
}

export function openLightbox(items, startIndex = 0) {
  lightboxState.items = items;
  lightboxState.idx = Math.max(0, Math.min(startIndex, items.length - 1));
  renderLightboxFrame();
  ensureLightbox().classList.add("is-open");
}

export function closeLightbox() {
  if (lightboxState.el) lightboxState.el.classList.remove("is-open");
}

export function detectUserPlatform() {
  const ua = (navigator.userAgent || "").toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("windows")) return "windows";
  return null;
}

export function platformIcon(platformId) {
  if (platformId === "android") return "📱";
  if (platformId === "windows") return "🖥️";
  return "📦";
}

export function renderVerifyDetails(sha256, lang, { fileName = "", releaseDate = "" } = {}) {
  if (!sha256 && !fileName && !releaseDate) return "";
  const isAr = lang === "ar";
  const summaryLabel = isAr
    ? "تفاصيل الملف والتحقق من سلامته"
    : "File details & safety check";
  return `
    <details class="shell-verify-details">
      <summary>🔒 ${escapeHtml(summaryLabel)}</summary>
      <div class="shell-verify-body">
        ${fileName ? `<div class="shell-verify-meta"><span>${isAr ? "اسم الملف:" : "File:"}</span> <code class="mono" dir="ltr">${escapeHtml(fileName)}</code></div>` : ""}
        ${releaseDate ? `<div class="shell-verify-meta"><span>${isAr ? "تاريخ الإصدار:" : "Released:"}</span> <span class="mono" dir="ltr">${escapeHtml(releaseDate)}</span></div>` : ""}
        ${sha256 ? `
          <div class="shell-hash-row">
            <code class="shell-hash-code">${escapeHtml(sha256)}</code>
            <button type="button" class="shell-copy-btn" data-copy-value="${escapeHtml(sha256)}">${isAr ? "نسخ" : "Copy"}</button>
          </div>` : ""}
      </div>
    </details>
  `;
}

export function isMobileViewport() {
  const small = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
  return Boolean(small || detectUserPlatform() === "android");
}

export function renderDeviceFrame({ title, badge, src, alt, aspectClass = "" }) {
  return `
    <div class="device-frame">
      <div class="device-frame-bar">
        <span class="device-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="device-title">${escapeHtml(title)}</span>
        ${badge ? `<span class="device-badge">${escapeHtml(badge)}</span>` : `<span></span>`}
      </div>
      <div class="device-frame-body ${escapeHtml(aspectClass)}">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" />
      </div>
    </div>
  `;
}

export function renderDualDeviceFrame({
  title,
  badge,
  desktopSrc,
  mobileScreenSrc = "",
  alt,
  aspectClass = "",
  phoneAlt = "",
  phoneClickAttr = "",
  phoneHint = "",
  href = "",
}) {
  const rawFrame = renderDeviceFrame({ title, badge, src: desktopSrc, alt, aspectClass });
  const frame = href
    ? `<a class="store-spot-frame-link" href="${escapeHtml(href)}">${rawFrame}</a>`
    : rawFrame;
  if (!mobileScreenSrc) return frame;
  const tag = phoneClickAttr ? "button" : "div";
  const attrs = phoneClickAttr
    ? `type="button" ${phoneClickAttr} aria-label="${escapeHtml(phoneHint || phoneAlt || "Preview mobile")}" title="${escapeHtml(phoneHint || "")}"`
    : "";
  return `
    <div class="dual-stage">
      ${frame}
      <${tag} class="dual-phone-peek ${phoneClickAttr ? "is-clickable" : ""}" ${attrs}>
        <span class="dual-phone-screen">
          <span class="dual-phone-cam" aria-hidden="true"></span>
          <img src="${escapeHtml(mobileScreenSrc)}" alt="${escapeHtml(phoneAlt || alt)}" />
        </span>
      </${tag}>
    </div>
  `;
}

export function renderResponsivePromoMedia({ promoSrc, mobileScreenSrc = "", alt }) {
  const portraitHtml = mobileScreenSrc
    ? `<span class="promo-portrait-stage">
        <span class="promo-portrait-bezel">
          <span class="promo-portrait-cam" aria-hidden="true"></span>
          <img class="promo-portrait-img" src="${escapeHtml(mobileScreenSrc)}" alt="${escapeHtml(alt)}" decoding="async" />
        </span>
      </span>`
    : "";
  return `<img class="promo-landscape-img" src="${escapeHtml(promoSrc)}" alt="${escapeHtml(alt)}" decoding="async" />${portraitHtml}`;
}

export function renderMobilePromoFrame({ src, mobileScreenSrc = "", alt, badge = "", aspectClass = "" }) {
  const cls = [
    "promo-mobile-frame",
    mobileScreenSrc ? "has-mobile-portrait" : "",
    aspectClass,
  ]
    .filter(Boolean)
    .join(" ");
  return `
    <div class="${escapeHtml(cls)}">
      ${renderResponsivePromoMedia({ promoSrc: src, mobileScreenSrc, alt })}
      ${badge ? `<span class="promo-mobile-badge">${escapeHtml(badge)}</span>` : ""}
    </div>
  `;
}

export async function initShell({ activeRoute = "./index.html", activeProductId = null } = {}) {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = currentTheme;

  const registry = await loadRegistry();
  const headerEl = document.getElementById("ecosystem-header");
  const footerEl = document.getElementById("ecosystem-footer");

  function renderChrome() {
    const lang = currentLang;
    const theme = currentTheme;
    const navItems = registry.products
      .filter((p) => p.status === "active" || p.status === "beta" || p.status === "maintenance")
      .sort((a, b) => a.order - b.order);

    const ownerText = t(registry.ecosystem.owner, lang);
    const subText = lang === "ar" ? "برامج سطح المكتب والموبايل" : "Desktop & Mobile Software";
    const homeLabel = lang === "ar" ? "الرئيسية" : "Home";
    const copyRight = lang === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved";
    const toggleLangLabel = lang === "ar" ? "EN" : "عربي";
    const toggleThemeIcon = theme === "dark" ? "☀️" : "🌙";
    const toggleThemeText =
      theme === "dark"
        ? (lang === "ar" ? "فاتح" : "Light")
        : (lang === "ar" ? "داكن" : "Dark");

    if (headerEl) {
      headerEl.className = "shell-header";
      headerEl.innerHTML = `
        <div class="container shell-header-inner">
          <a class="shell-brand" href="./index.html" aria-label="${escapeHtml(ownerText)}">
            <span class="shell-brand-mark">${escapeHtml(registry.ecosystem.shortOwner || "DMM")}</span>
            <span class="shell-brand-text">
              <span class="shell-brand-title" dir="auto">${escapeHtml(ownerText)}</span>
              <span class="shell-brand-sub">${escapeHtml(subText)}</span>
            </span>
          </a>
          <div class="shell-nav-wrap">
            <nav id="shell-nav-menu" class="shell-nav" aria-label="Primary">
              <a class="shell-nav-link ${!activeProductId && activeRoute === "./index.html" ? "is-active" : ""}" href="./index.html">${escapeHtml(homeLabel)}</a>
              ${navItems
                .map(
                  (p) =>
                    `<a class="shell-nav-link ${activeProductId === p.id ? "is-active" : ""}" href="${escapeHtml(p.route)}">${escapeHtml(t(p.navLabel, lang) || p.name)}</a>`
                )
                .join("")}
            </nav>
            <button id="themeToggle" class="shell-control-btn" type="button" aria-label="Toggle Theme" data-current-theme="${theme}"><span aria-hidden="true">${toggleThemeIcon}</span><span class="shell-control-text">${escapeHtml(toggleThemeText)}</span></button>
            <button id="langToggle" class="shell-control-btn" type="button" aria-label="Switch Language">${escapeHtml(toggleLangLabel)}</button>
            <button id="shellMenuBtn" class="shell-menu-btn" type="button" aria-expanded="false" aria-controls="shell-nav-menu" aria-label="Toggle Menu">☰</button>
          </div>
        </div>
      `;

      headerEl.querySelector("#themeToggle").addEventListener("click", () => {
        setTheme(currentTheme === "dark" ? "light" : "dark");
      });

      headerEl.querySelector("#langToggle").addEventListener("click", () => {
        setLang(currentLang === "ar" ? "en" : "ar");
      });

      const menuBtn = headerEl.querySelector("#shellMenuBtn");
      const navMenu = headerEl.querySelector("#shell-nav-menu");
      menuBtn.addEventListener("click", () => {
        const open = navMenu.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.textContent = open ? "×" : "☰";
      });
    }

    if (footerEl) {
      footerEl.className = "shell-footer";
      footerEl.innerHTML = `
        <div class="container shell-footer-inner">
          <div>© 2026 <strong dir="auto">${escapeHtml(ownerText)}</strong> — ${escapeHtml(copyRight)}</div>
          <div class="shell-footer-links">
            <a href="./index.html">${escapeHtml(homeLabel)}</a>
            <a href="${escapeHtml(registry.ecosystem.githubProfileUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="mailto:${escapeHtml(registry.ecosystem.contactEmail)}">${escapeHtml(registry.ecosystem.contactEmail)}</a>
          </div>
        </div>
      `;
    }
  }

  renderChrome();
  onLangChange(renderChrome);
  onThemeChange(renderChrome);

  return { registry };
}

export function renderRelatedProductsHtml(bundles, excludeProductId, lang) {
  const others = bundles.filter((b) => b.product.id !== excludeProductId);
  return `
    <div class="shell-related-grid">
      ${others
        .map(
          ({ entry, product }) => {
            const name = productDisplayName(product, lang, entry);
            return `
        <a class="shell-related-card" href="${escapeHtml(product.route)}">
          <img src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(name)} logo" />
          <div>
            <strong>${escapeHtml(name)}</strong>
            <span>${escapeHtml(t(product.shortDescription, lang))}</span>
          </div>
        </a>`;
          }
        )
        .join("")}
    </div>
  `;
}
