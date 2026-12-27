import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();

function trimReleasesToLatest(releases) {
  const byEd = releases?.latestByEdition || {};
  const keepIds = new Set(Object.values(byEd));
  const seenEd = new Set();
  const filtered = [];
  for (const r of releases?.releases || []) {
    const ed = r.edition || r.editionId || "default";
    if (keepIds.has(r.releaseId) || keepIds.has(r.version) || !seenEd.has(ed)) {
      seenEd.add(ed);
      filtered.push(r);
    }
  }
  return {
    schemaVersion: releases.schemaVersion,
    productId: releases.productId,
    updatedAt: releases.updatedAt,
    latestByEdition: releases.latestByEdition,
    releases: filtered,
  };
}

function trimProductForHome(product) {
  const p = { ...product };
  delete p.longDescription;
  delete p.faqs;
  delete p.guideSteps;
  delete p.systemRequirements;
  if (p.assets) {
    p.assets = { ...p.assets };
    if (Array.isArray(p.assets.screenshots)) {
      p.assets.screenshots = p.assets.screenshots.slice(0, 2);
    }
  }
  return p;
}

function trimProductForRelated(product) {
  return {
    id: product.id,
    name: product.name,
    status: product.status,
    route: product.route,
    tagline: product.tagline,
    shortDescription: product.shortDescription,
    category: product.category,
    badges: product.badges,
    accent: product.accent,
    assets: product.assets
      ? {
          logo: product.assets.logo,
          favicon: product.assets.favicon,
          heroImage: product.assets.heroImage,
          heroImageByTheme: product.assets.heroImageByTheme,
        }
      : undefined,
    editions: product.editions,
  };
}

export function buildEcosystemBundle(rootDir = ROOT) {
  const regPath = path.join(rootDir, "docs/product-management/PRODUCT_REGISTRY.json");
  const registry = JSON.parse(fs.readFileSync(regPath, "utf8"));
  const products = {};
  const homeProducts = {};

  for (const entry of registry.products || []) {
    const prodAbs = path.join(rootDir, entry.productFile);
    const relAbs = path.join(rootDir, entry.releasesFile);
    if (!fs.existsSync(prodAbs) || !fs.existsSync(relAbs)) continue;
    const product = JSON.parse(fs.readFileSync(prodAbs, "utf8"));
    const releases = JSON.parse(fs.readFileSync(relAbs, "utf8"));
    products[entry.id] = { product, releases };
    homeProducts[entry.id] = {
      product: trimProductForHome(product),
      releases: trimReleasesToLatest(releases),
    };
  }

  const generatedAt = new Date().toISOString();

  // 1. Full fallback bundle (backward compatible)
  const bundle = {
    schemaVersion: "1.0.0",
    generatedAt,
    registry,
    products,
  };
  const outPath = path.join(rootDir, "shared/ecosystem-bundle.json");
  const minified = JSON.stringify(bundle);
  fs.writeFileSync(outPath, minified, "utf8");

  // 2. Slim Home bundle
  const homeBundle = {
    schemaVersion: "1.0.0",
    generatedAt,
    registry,
    products: homeProducts,
  };
  const homeOutPath = path.join(rootDir, "shared/home-bundle.json");
  const homeMinified = JSON.stringify(homeBundle);
  fs.writeFileSync(homeOutPath, homeMinified, "utf8");

  // 3. Per-product isolated fast bundles (full active product + light related summaries)
  const bundlesDir = path.join(rootDir, "shared/bundles");
  fs.mkdirSync(bundlesDir, { recursive: true });
  const pageBundles = {};
  for (const [id, pair] of Object.entries(products)) {
    const pageProducts = {};
    for (const [otherId, otherPair] of Object.entries(products)) {
      if (otherId === id) {
        pageProducts[otherId] = pair;
      } else {
        pageProducts[otherId] = {
          product: trimProductForRelated(otherPair.product),
          releases: trimReleasesToLatest(otherPair.releases),
        };
      }
    }
    const pageObj = {
      schemaVersion: "1.0.0",
      generatedAt,
      registry,
      productId: id,
      products: pageProducts,
    };
    const pageMin = JSON.stringify(pageObj);
    const pOut = path.join(bundlesDir, `${id}.json`);
    fs.writeFileSync(pOut, pageMin, "utf8");
    pageBundles[id] = {
      rawKB: +(Buffer.byteLength(pageMin, "utf8") / 1024).toFixed(1),
      gzKB: +(zlib.gzipSync(pageMin, { level: 9 }).length / 1024).toFixed(1),
    };
  }

  return {
    outPath,
    rawKB: +(Buffer.byteLength(minified, "utf8") / 1024).toFixed(1),
    gzKB: +(zlib.gzipSync(minified, { level: 9 }).length / 1024).toFixed(1),
    homeRawKB: +(Buffer.byteLength(homeMinified, "utf8") / 1024).toFixed(1),
    homeGzKB: +(zlib.gzipSync(homeMinified, { level: 9 }).length / 1024).toFixed(1),
    pageBundles,
    count: Object.keys(products).length,
  };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("build-bundle.mjs")) {
  const res = buildEcosystemBundle(ROOT);
  console.log(`OK: Built ecosystem-bundle (${res.count} products, raw=${res.rawKB} KB, gzip=${res.gzKB} KB)`);
  console.log(`OK: Built home-bundle (raw=${res.homeRawKB} KB, gzip=${res.homeGzKB} KB)`);
  for (const [id, m] of Object.entries(res.pageBundles)) {
    console.log(`  bundle/${id}.json: raw=${m.rawKB} KB, gzip=${m.gzKB} KB`);
  }
}
