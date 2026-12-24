import fs from "node:fs";
import path from "node:path";
import { validateSchema, getArg, hasFlag } from "./schema-validator.mjs";

async function checkUrlHead(url) {
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "manual" });
    return { ok: [200, 301, 302, 303, 307, 308].includes(res.status), status: res.status };
  } catch (err) {
    return { ok: false, status: `ERR:${err.message}` };
  }
}

export async function validateReleases(rootDir = process.cwd(), onlyProductId = null, checkUrls = false) {
  const errors = [];
  const schemaPath = path.join(rootDir, "schemas/release.schema.json");
  const registryPath = path.join(rootDir, "docs/product-management/PRODUCT_REGISTRY.json");

  if (!fs.existsSync(schemaPath)) return [`Missing schema: ${schemaPath}`];
  if (!fs.existsSync(registryPath)) return [`Missing registry: ${registryPath}`];

  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));

  const targets = onlyProductId
    ? registry.products.filter((p) => p.id === onlyProductId)
    : registry.products;

  if (onlyProductId && targets.length === 0) {
    return [`Product "${onlyProductId}" not found in PRODUCT_REGISTRY.json`];
  }

  for (const regEntry of targets) {
    const absProduct = path.join(rootDir, regEntry.productFile);
    const absReleases = path.join(rootDir, regEntry.releasesFile);

    if (!fs.existsSync(absProduct) || !fs.existsSync(absReleases)) {
      errors.push(`[${regEntry.id}] Missing product or releases JSON`);
      continue;
    }

    const prod = JSON.parse(fs.readFileSync(absProduct, "utf8"));
    let relDoc;
    try {
      relDoc = JSON.parse(fs.readFileSync(absReleases, "utf8"));
    } catch (err) {
      errors.push(`[${regEntry.id}] Invalid JSON in ${regEntry.releasesFile}: ${err.message}`);
      continue;
    }

    errors.push(...validateSchema(relDoc, schema, `${regEntry.id}.releases`));

    if (relDoc.productId !== regEntry.id) {
      errors.push(`[${regEntry.id}] releases.productId "${relDoc.productId}" mismatches registry id "${regEntry.id}"`);
    }

    const validPlatforms = new Set((prod.platforms || []).map((p) => p.id));
    const editionToPlatform = new Map((prod.editions || []).map((e) => [e.id, e.platform]));

    const seenReleaseIds = new Set();
    const releaseMap = new Map();
    const currentByEdition = new Map();

    for (const r of relDoc.releases || []) {
      if (seenReleaseIds.has(r.releaseId)) {
        errors.push(`[${regEntry.id}] Duplicate releaseId "${r.releaseId}"`);
      }
      seenReleaseIds.add(r.releaseId);
      releaseMap.set(r.releaseId, r);

      if (r.productId !== regEntry.id) {
        errors.push(`[${regEntry.id}] Release "${r.releaseId}" has mismatched productId "${r.productId}"`);
      }
      if (!validPlatforms.has(r.platform)) {
        errors.push(`[${regEntry.id}] Release "${r.releaseId}" references unknown platform "${r.platform}"`);
      }
      if (!editionToPlatform.has(r.edition)) {
        errors.push(`[${regEntry.id}] Release "${r.releaseId}" references unknown edition "${r.edition}"`);
      } else if (editionToPlatform.get(r.edition) !== r.platform) {
        errors.push(`[${regEntry.id}] Release "${r.releaseId}" platform "${r.platform}" does not match edition "${r.edition}" platform "${editionToPlatform.get(r.edition)}"`);
      }

      if (r.status === "current" && r.isLatestForEdition) {
        if (currentByEdition.has(r.edition)) {
          errors.push(`[${regEntry.id}] Multiple current+latest releases for edition "${r.edition}"`);
        }
        currentByEdition.set(r.edition, r);
      }

      if (checkUrls && r.status === "current") {
        const res = await checkUrlHead(r.downloadUrl);
        if (!res.ok) {
          errors.push(`[${regEntry.id}] Broken downloadUrl (status ${res.status}) for "${r.releaseId}": ${r.downloadUrl}`);
        }
      }
    }

    // Verify latestByEdition pointers
    for (const [editionId, relId] of Object.entries(relDoc.latestByEdition || {})) {
      if (!editionToPlatform.has(editionId)) {
        errors.push(`[${regEntry.id}] latestByEdition references unknown edition "${editionId}"`);
        continue;
      }
      const target = releaseMap.get(relId);
      if (!target) {
        errors.push(`[${regEntry.id}] latestByEdition["${editionId}"] points to missing releaseId "${relId}"`);
      } else if (target.edition !== editionId) {
        errors.push(`[${regEntry.id}] latestByEdition["${editionId}"] points to release "${relId}" with edition "${target.edition}"`);
      } else if (target.status !== "current" || !target.isLatestForEdition) {
        errors.push(`[${regEntry.id}] latestByEdition["${editionId}"] points to non-current release "${relId}"`);
      }
    }

    // Ensure every registered edition has a latestByEdition pointer
    for (const ed of prod.editions || []) {
      if (!relDoc.latestByEdition || !relDoc.latestByEdition[ed.id]) {
        errors.push(`[${regEntry.id}] Registered edition "${ed.id}" has no latestByEdition entry`);
      }
    }

    // Verify legacy update manifests parse cleanly and contain valid HTTPS URLs
    for (const manRel of regEntry.legacyUpdateManifests || []) {
      const manAbs = path.join(rootDir, manRel);
      if (!fs.existsSync(manAbs)) continue;
      let man;
      try {
        man = JSON.parse(fs.readFileSync(manAbs, "utf8").replace(/^\uFEFF/, ""));
      } catch (err) {
        errors.push(`[${regEntry.id}] Invalid JSON in legacy manifest ${manRel}: ${err.message}`);
        continue;
      }
      for (const [k, v] of Object.entries(man)) {
        if (k.toLowerCase().includes("url") && typeof v === "string" && v.length > 0 && !v.startsWith("https://")) {
          errors.push(`[${regEntry.id}] Legacy manifest ${manRel}.${k} is not HTTPS: ${v}`);
        }
      }
    }
  }

  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = getArg("--root") || process.cwd();
  const productId = getArg("--product");
  const checkUrls = hasFlag("--check-urls");
  const errors = await validateReleases(root, productId, checkUrls);
  if (errors.length > 0) {
    console.error("RELEASE VALIDATION FAILED:");
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`OK: Releases valid${productId ? ` (${productId})` : " (all registered products)"}${checkUrls ? " [live URLs verified]" : ""}.`);
}
