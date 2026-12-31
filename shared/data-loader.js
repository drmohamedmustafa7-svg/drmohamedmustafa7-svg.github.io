/**
 * Shared read-only data loaders with zero-waterfall preloaded bundle,
 * synchronous localStorage stale-while-revalidate, and background ETag revalidation.
 */

const REGISTRY_PATH = "./docs/product-management/PRODUCT_REGISTRY.json";
const BUNDLE_PATH = "./shared/ecosystem-bundle.json?v=14";
const HOME_BUNDLE_PATH = "./shared/home-bundle.json?v=14";
const pageBundlePath = (id) => `./shared/bundles/${id}.json?v=14`;
const LS_CACHE_PREFIX = "dmm_bundle_v14_";
const LS_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days max stale; revalidated silently on load

try {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const k = localStorage.key(i);
    if (
      k &&
      (k.startsWith("dmm_bundle_v11_") ||
        k.startsWith("dmm_bundle_v12_") ||
        k.startsWith("dmm_bundle_v13_"))
    ) {
      localStorage.removeItem(k);
    }
  }
} catch {}

const updateListeners = new Set();
const memBundles = new Map();
const promiseMap = new Map();
const servedFromStorageScopes = new Set();
const revalScheduled = new Set();

function resolveActiveScope(explicitProductId = null) {
  if (explicitProductId) {
    return {
      key: explicitProductId,
      lsKey: `${LS_CACHE_PREFIX}${explicitProductId}`,
      url: pageBundlePath(explicitProductId),
    };
  }
  const pre = typeof document !== "undefined"
    ? document.querySelector('link[data-dmm-bundle]')?.getAttribute("data-dmm-bundle")
    : null;
  if (pre && pre !== "home") {
    return {
      key: pre,
      lsKey: `${LS_CACHE_PREFIX}${pre}`,
      url: pageBundlePath(pre),
    };
  }
  return {
    key: "__home__",
    lsKey: `${LS_CACHE_PREFIX}home`,
    url: HOME_BUNDLE_PATH,
  };
}

export function onEcosystemUpdate(fn) {
  updateListeners.add(fn);
  return () => updateListeners.delete(fn);
}

function notifyUpdate() {
  for (const fn of updateListeners) {
    try {
      fn();
    } catch (err) {
      console.error("onEcosystemUpdate listener error:", err);
    }
  }
}

function readLocalBundle(scope = resolveActiveScope()) {
  if (memBundles.has(scope.key)) return memBundles.get(scope.key);
  try {
    const raw = localStorage.getItem(scope.lsKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.data?.registry?.products || !parsed.data?.products) return null;
    if (Date.now() - (parsed.savedAt || 0) > LS_TTL_MS) return null;
    memBundles.set(scope.key, parsed.data);
    servedFromStorageScopes.add(scope.key);
    return parsed.data;
  } catch {
    return null;
  }
}

function writeLocalBundle(data, scope = resolveActiveScope()) {
  if (!data?.registry?.products || !data?.products) return;
  memBundles.set(scope.key, data);
  try {
    localStorage.setItem(scope.lsKey, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

async function fetchJson(url, mode = "default") {
  const res = await fetch(url, { cache: mode, credentials: "same-origin" });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  return res.json();
}

async function fetchIndividualEcosystem(mode = "no-cache", scope = resolveActiveScope()) {
  const registry = await fetchJson(REGISTRY_PATH, mode);
  const visible = (registry.products || [])
    .filter((p) => p.status === "active" || p.status === "beta" || p.status === "maintenance")
    .sort((a, b) => a.order - b.order);

  const entries = await Promise.all(
    visible.map(async (entry) => {
      const [product, releases] = await Promise.all([
        fetchJson(entry.productFile, mode),
        fetchJson(entry.releasesFile, mode),
      ]);
      return [entry.id, { product, releases }];
    })
  );

  const data = {
    schemaVersion: "1.0.0",
    generatedAt: new Date().toISOString(),
    registry,
    products: Object.fromEntries(entries),
  };
  writeLocalBundle(data, scope);
  return data;
}

function scheduleIdle(fn, delayMs = 1500) {
  const run = () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(() => fn(), { timeout: 2500 });
    } else {
      setTimeout(fn, 200);
    }
  };
  setTimeout(run, delayMs);
}

async function ensureBundle(explicitProductId = null) {
  const scope = resolveActiveScope(explicitProductId);
  const cached = readLocalBundle(scope);
  if (cached) return cached;

  if (!promiseMap.has(scope.key)) {
    const p = (async () => {
      try {
        // Matches <link rel="preload" as="fetch" href="..." crossorigin>
        const data = await fetchJson(scope.url, "default");
        if (data?.registry?.products && data?.products) {
          writeLocalBundle(data, scope);
          return data;
        }
      } catch (err) {
        try {
          const fallback = await fetchJson(BUNDLE_PATH, "default");
          if (fallback?.registry?.products && fallback?.products) {
            writeLocalBundle(fallback, scope);
            return fallback;
          }
        } catch {}
        console.warn("Preload bundle unavailable, falling back to individual JSONs:", err);
      }
      return fetchIndividualEcosystem("no-cache", scope);
    })();
    promiseMap.set(scope.key, p);
  }
  return promiseMap.get(scope.key);
}

async function revalidateInBackground(productId = null) {
  const scope = resolveActiveScope(productId);
  if (!servedFromStorageScopes.has(scope.key)) return;
  if (revalScheduled.has(scope.key)) return;
  revalScheduled.add(scope.key);

  scheduleIdle(async () => {
    try {
      const current = await ensureBundle(productId);
      const fresh = await fetchJson(scope.url, "no-cache").catch(() => null);
      let changed = false;
      if (fresh?.registry?.products && fresh?.products) {
        if (
          fresh.generatedAt !== current.generatedAt ||
          JSON.stringify(fresh.products) !== JSON.stringify(current.products) ||
          JSON.stringify(fresh.registry) !== JSON.stringify(current.registry)
        ) {
          writeLocalBundle(fresh, scope);
          changed = true;
        }
      } else if (productId) {
        const entry = current.registry.products.find((p) => p.id === productId);
        if (entry) {
          const [freshReg, freshProd, freshRel] = await Promise.all([
            fetchJson(REGISTRY_PATH, "no-cache"),
            fetchJson(entry.productFile, "no-cache"),
            fetchJson(entry.releasesFile, "no-cache"),
          ]);
          const prevProd = current.products[productId]?.product;
          const prevRel = current.products[productId]?.releases;
          if (
            JSON.stringify(freshReg) !== JSON.stringify(current.registry) ||
            JSON.stringify(freshProd) !== JSON.stringify(prevProd) ||
            JSON.stringify(freshRel) !== JSON.stringify(prevRel)
          ) {
            writeLocalBundle(
              {
                ...current,
                registry: freshReg,
                products: { ...current.products, [productId]: { product: freshProd, releases: freshRel } },
              },
              scope
            );
            changed = true;
          }
        }
      }
      if (changed) notifyUpdate();
    } catch {
      // Offline or transient network error — keep fast cached state silently
    }
  }, 150);
}

export async function loadRegistry() {
  const bundle = await ensureBundle(null);
  return bundle.registry;
}

export async function loadProductBundle(productId) {
  const bundle = await ensureBundle(productId);
  const entry = bundle.registry.products.find((p) => p.id === productId);
  if (!entry) {
    throw new Error(`Product "${productId}" is not registered in PRODUCT_REGISTRY.json`);
  }
  let pair = bundle.products[productId];
  if (!pair || (bundle.productId && bundle.productId !== productId)) {
    const [product, releases] = await Promise.all([
      fetchJson(entry.productFile, "no-cache"),
      fetchJson(entry.releasesFile, "no-cache"),
    ]);
    pair = { product, releases };
    writeLocalBundle(
      {
        ...bundle,
        products: { ...bundle.products, [productId]: pair },
      },
      resolveActiveScope(productId)
    );
  }
  revalidateInBackground(productId);
  return { registry: bundle.registry, entry, product: pair.product, releases: pair.releases };
}

export async function loadActiveEcosystemBundles({ revalidate = false } = {}) {
  const bundle = await ensureBundle(null);
  const visible = bundle.registry.products
    .filter((p) => p.status === "active" || p.status === "beta" || p.status === "maintenance")
    .sort((a, b) => a.order - b.order);

  const bundles = [];
  for (const entry of visible) {
    let pair = bundle.products[entry.id];
    if (!pair) {
      const [product, releases] = await Promise.all([
        fetchJson(entry.productFile, "no-cache"),
        fetchJson(entry.releasesFile, "no-cache"),
      ]);
      pair = { product, releases };
    }
    bundles.push({ entry, product: pair.product, releases: pair.releases });
  }
  if (revalidate) revalidateInBackground(null);
  return { registry: bundle.registry, bundles };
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
      .filter((ed) => ed.platform === platform.id && !ed.hidden)
      .map((edition) => ({
        edition,
        release: byId.get(latestMap[edition.id]) || null,
      }));
    return { platform, items };
  }, 300);
}

export function getPrimaryDownload(product, releasesDoc) {
  const groups = getLatestReleasesByPlatform(product, releasesDoc);
  const all = groups.flatMap((g) => g.items).filter((i) => i.release);
  return (
    all.find((i) => i.edition.recommended && i.edition.platform === "windows") ||
    all.find((i) => i.edition.recommended) ||
    all[0] ||
    null
  );
}

function compareSemverDesc(a, b) {
  const pa = String(a || "").split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b || "").split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pb[i] || 0) - (pa[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export function summarizePlatformVersions(product, releasesDoc) {
  const groups = getLatestReleasesByPlatform(product, releasesDoc);
  return groups.map(({ platform, items }) => {
    const versions = [...new Set(items.map((i) => i.release?.version).filter(Boolean))];
    const recVer = items.find((i) => i.edition?.recommended && i.release?.version)?.release?.version || null;
    const highestVer = versions.length > 0 ? [...versions].sort(compareSemverDesc)[0] : null;
    const primaryVersion = recVer || highestVer || null;
    return {
      platform,
      versions,
      primaryVersion,
      primaryVersionLabel: primaryVersion ? `v${primaryVersion}` : "—",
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
