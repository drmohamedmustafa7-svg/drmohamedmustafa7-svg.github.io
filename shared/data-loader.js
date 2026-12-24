/**
 * Shared read-only data loaders and safe DOM helpers.
 * Fetches exclusively from central PRODUCT_REGISTRY.json and per-product JSON files.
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
