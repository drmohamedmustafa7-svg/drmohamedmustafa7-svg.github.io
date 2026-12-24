/**
 * Shared Ecosystem Shell: dynamic navigation from PRODUCT_REGISTRY.json,
 * bilingual AR/EN (RTL/LTR) switcher, clipboard copy, toast, and lightbox.
 */
import { loadRegistry, t, escapeHtml } from "./data-loader.js";

const LANG_KEY = "dmm_lang";
const listeners = new Set();

let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";

export function getLang() {
  return currentLang;
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setLang(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  for (const fn of listeners) fn(currentLang);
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
      showToast(currentLang === "ar" ? "تم النسخ إلى الحافظة!" : "Copied to clipboard!");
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

export async function initShell({ activeRoute = "./index.html", activeProductId = null } = {}) {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const registry = await loadRegistry();
  const headerEl = document.getElementById("ecosystem-header");
  const footerEl = document.getElementById("ecosystem-footer");

  function renderChrome(lang) {
    const navItems = registry.products
      .filter((p) => p.status === "active" || p.status === "beta" || p.status === "maintenance")
      .sort((a, b) => a.order - b.order);

    const ownerText = t(registry.ecosystem.owner, lang);
    const subText = lang === "ar" ? "منظومة البرامج الرسمية" : "Official Software Ecosystem";
    const homeLabel = lang === "ar" ? "الرئيسية" : "Home";
    const copyRight = lang === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved";
    const docsLabel = lang === "ar" ? "وثائق المنظومة" : "Ecosystem Docs";
    const toggleLabel = lang === "ar" ? "EN" : "عربي";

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
              <a class="shell-nav-link" href="${escapeHtml(registry.ecosystem.githubProfileUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
            </nav>
            <button id="langToggle" class="shell-lang-btn" type="button" aria-label="Switch Language">${escapeHtml(toggleLabel)}</button>
            <button id="shellMenuBtn" class="shell-menu-btn" type="button" aria-expanded="false" aria-controls="shell-nav-menu" aria-label="Toggle Menu">☰</button>
          </div>
        </div>
      `;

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
          <div><strong dir="auto">${escapeHtml(ownerText)}</strong> — ${escapeHtml(copyRight)}</div>
          <div class="shell-footer-links">
            <a href="./index.html">${escapeHtml(homeLabel)}</a>
            <a href="https://github.com/${escapeHtml(registry.ecosystem.repository)}/tree/main/docs/product-management" target="_blank" rel="noopener noreferrer">${escapeHtml(docsLabel)}</a>
            <a href="${escapeHtml(registry.ecosystem.githubProfileUrl)}" target="_blank" rel="noopener noreferrer">GitHub Profile</a>
            <a href="mailto:${escapeHtml(registry.ecosystem.contactEmail)}">${escapeHtml(registry.ecosystem.contactEmail)}</a>
          </div>
        </div>
      `;
    }
  }

  renderChrome(currentLang);
  onLangChange(renderChrome);

  return { registry };
}

export function renderRelatedProductsHtml(bundles, excludeProductId, lang) {
  const others = bundles.filter((b) => b.product.id !== excludeProductId);
  return `
    <div class="shell-related-grid">
      ${others
        .map(
          ({ product }) => `
        <a class="shell-related-card" href="${escapeHtml(product.route)}">
          <img src="${escapeHtml(product.assets.logo)}" alt="${escapeHtml(product.name)} logo" loading="lazy" />
          <div>
            <strong>${escapeHtml(product.name)}</strong>
            <span>${escapeHtml(t(product.shortDescription, lang))}</span>
          </div>
        </a>`
        )
        .join("")}
    </div>
  `;
}
