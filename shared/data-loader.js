/**
 * Shared read-only data loaders, theme-aware asset helpers, and safe DOM helpers.
 */

const REGISTRY_PATH = "./docs/product-management/PRODUCT_REGISTRY.json";

async function fetchJson(url) {
  const sep = url.includes("?") ? "&" : "?";
  const res = await fetch(`${url}${sep}v=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  return res.json();
}

let cachedRegistryPromise = null;

export function loadRegistry() {
  if (!cachedRegistryPromise) {
    cachedRegistryPromise = fetchJson(REGISTRY_PATH);
  }
  return cachedRegistryPromise;
}

export async function loadProductBundle(productId) {
  const registry = await loadRegistry();
  const entry = registry.products.find((p) => p.id === productId);
  if (!entry) {
    throw new Error(`Product "${productId}" is not registered in PRODUCT_REGISTRY.json`);
  }
  const [product, releases] = await Promise.all([
    fetchJson(entry.productFile),
    fetchJson(entry.releasesFile),
  ]);
  return { registry, entry, product, releases };
}

export async function loadActiveEcosystemBundles() {
  const registry = await loadRegistry();
  const visible = registry.products
    .filter((p) => p.status === "active" || p.status === "beta" || p.status === "maintenance")
    .sort((a, b) => a.order - b.order);

  const bundles = await Promise.all(
    visible.map(async (entry) => {
      const [product, releases] = await Promise.all([
        fetchJson(entry.productFile),
        fetchJson(entry.releasesFile),
      ]);
      return { entry, product, releases };
    })
  );

  return { registry, bundles };
}

export function t(value, lang = "ar") {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.en || value.ar || "";
}

export function productDisplayName(product, lang = "ar", entry = null) {
  if (lang === "en" && entry?.navLabel?.en && /[^\x00-\x7F]/.test(product?.name || "")) {
    return entry.navLabel.en;
  }
  return product?.name || t(entry?.navLabel, lang) || "";
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function getLatestReleasesByPlatform(product, releasesDoc) {
  const byId = new Map((releasesDoc.releases || []).map((r) => [r.releaseId, r]));
  const latestMap = releasesDoc.latestByEdition || {};
  return (product.platforms || []).map((platform) => {
    const items = (product.editions || [])
      .filter((ed) => ed.platform === platform.id)
      .map((edition) => ({
        edition,
        release: byId.get(latestMap[edition.id]) || null,
      }));
    return { platform, items };
  });
}

export function getPrimaryDownload(product, releasesDoc) {
  const groups = getLatestReleasesByPlatform(product, releasesDoc);
  const all = groups.flatMap((g) => g.items).filter((i) => i.release);
  return all.find((i) => i.edition.recommended && i.edition.platform === "windows")
    || all.find((i) => i.edition.recommended)
    || all[0]
    || null;
}

export function summarizePlatformVersions(product, releasesDoc) {
  const groups = getLatestReleasesByPlatform(product, releasesDoc);
  return groups.map(({ platform, items }) => {
    const versions = [...new Set(items.map((i) => i.release?.version).filter(Boolean))];
    return {
      platform,
      versions,
      versionLabel: versions.length > 0 ? versions.map((v) => `v${v}`).join(" / ") : "—",
    };
  });
}

export function getHeroImageForTheme(product, theme = "dark") {
  const byTheme = product.assets?.heroImageByTheme;
  if (byTheme && byTheme[theme]) return byTheme[theme];
  return product.assets?.heroImage || null;
}

export function getHeroImageForContext(product, theme = "dark", lang = "ar") {
  const matrix = product.assets?.heroImageMatrix;
  const fallbackLang = lang === "ar" ? "en" : "ar";
  if (matrix?.[theme]?.[lang]) return matrix[theme][lang];
  if (matrix?.[theme]?.[fallbackLang]) return matrix[theme][fallbackLang];
  const byTheme = getHeroImageForTheme(product, theme);
  if (byTheme) return byTheme;
  const matched = getScreenshotsForContext(product, theme, lang, { includeAll: false });
  return matched[0]?.src || product.assets?.screenshots?.[0]?.src || null;
}

export function getScreenshotsForTheme(product, theme = "dark", includeAll = false) {
  const all = product.assets?.screenshots || [];
  if (includeAll || all.length === 0) return all;
  const matched = all.filter((s) => !s.theme || s.theme === theme || s.theme === "any");
  return matched.length > 0 ? matched : all;
}

export function getScreenshotsForContext(product, theme = "dark", lang = "ar", { includeAll = false } = {}) {
  const all = product.assets?.screenshots || [];
  if (all.length === 0) return [];
  const matchesTheme = (s) => !s.theme || s.theme === "any" || s.theme === theme;
  const matchesLang = (s) => !s.lang || s.lang === "any" || s.lang === lang;

  if (includeAll) {
    return [...all].sort((a, b) => {
      const score = (s) => (matchesTheme(s) ? 2 : 0) + (matchesLang(s) ? 1 : 0) + (s.theme === theme && s.lang === lang ? 2 : 0);
      return score(b) - score(a);
    });
  }

  const exact = all.filter((s) => matchesTheme(s) && matchesLang(s));
  if (exact.length > 0) return exact;
  const byTheme = all.filter(matchesTheme);
  if (byTheme.length > 0) return byTheme;
  return all;
}

export function hasMobileVisuals(product) {
  const m = product?.assets?.mobileHeroMatrix;
  return Boolean(m && (m.dark?.ar || m.dark?.en || m.light?.ar || m.light?.en));
}

export function getMobilePromoForContext(product, theme = "dark", lang = "ar") {
  const m = product?.assets?.mobileHeroMatrix;
  if (!m) return null;
  const fallbackLang = lang === "ar" ? "en" : "ar";
  const fallbackTheme = theme === "dark" ? "light" : "dark";
  return (
    m[theme]?.[lang] ||
    m[theme]?.[fallbackLang] ||
    m[fallbackTheme]?.[lang] ||
    m[fallbackTheme]?.[fallbackLang] ||
    null
  );
}

export function getMobileScreenForContext(product, theme = "dark", lang = "ar") {
  const m = product?.assets?.mobileScreenMatrix;
  if (!m) return null;
  const fallbackLang = lang === "ar" ? "en" : "ar";
  const fallbackTheme = theme === "dark" ? "light" : "dark";
  return (
    m[theme]?.[lang] ||
    m[theme]?.[fallbackLang] ||
    m[fallbackTheme]?.[lang] ||
    m[fallbackTheme]?.[fallbackLang] ||
    null
  );
}
