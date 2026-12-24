import fs from "node:fs";
import path from "node:path";
import { validateSchema, getArg } from "./schema-validator.mjs";

export function validateProducts(rootDir = process.cwd(), onlyProductId = null) {
  const errors = [];
  const schemaPath = path.join(rootDir, "schemas/product.schema.json");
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
    if (!fs.existsSync(absProduct)) {
      errors.push(`[${regEntry.id}] Missing product file: ${regEntry.productFile}`);
      continue;
    }

    let prod;
    try {
      prod = JSON.parse(fs.readFileSync(absProduct, "utf8"));
    } catch (err) {
      errors.push(`[${regEntry.id}] Invalid JSON in ${regEntry.productFile}: ${err.message}`);
      continue;
    }

    errors.push(...validateSchema(prod, schema, regEntry.id));

    if (prod.id !== regEntry.id) {
      errors.push(`[${regEntry.id}] product.id "${prod.id}" does not match registry id "${regEntry.id}"`);
    }
    if (prod.route !== regEntry.route) {
      errors.push(`[${regEntry.id}] product.route "${prod.route}" does not match registry route "${regEntry.route}"`);
    }

    // Platform & edition consistency
    const platformIds = new Set((prod.platforms || []).map((p) => p.id));
    if (platformIds.size !== (prod.platforms || []).length) {
      errors.push(`[${regEntry.id}] Duplicate platform IDs in product.json`);
    }

    const editionIds = new Set();
    for (const ed of prod.editions || []) {
      if (editionIds.has(ed.id)) {
        errors.push(`[${regEntry.id}] Duplicate edition id "${ed.id}"`);
      }
      editionIds.add(ed.id);
      if (!platformIds.has(ed.platform)) {
        errors.push(`[${regEntry.id}] Edition "${ed.id}" references unknown platform "${ed.platform}"`);
      }
    }

    // Local assets verification
    const assetPaths = [
      ["assets.logo", prod.assets?.logo],
      ["assets.favicon", prod.assets?.favicon],
    ];
    if (prod.assets?.heroImage) assetPaths.push(["assets.heroImage", prod.assets.heroImage]);
    if (prod.assets?.heroImageByTheme?.dark) assetPaths.push(["assets.heroImageByTheme.dark", prod.assets.heroImageByTheme.dark]);
    if (prod.assets?.heroImageByTheme?.light) assetPaths.push(["assets.heroImageByTheme.light", prod.assets.heroImageByTheme.light]);
    for (const mKey of ["heroImageMatrix", "mobileHeroMatrix", "mobileScreenMatrix"]) {
      for (const th of ["dark", "light"]) {
        for (const lg of ["ar", "en"]) {
          const val = prod.assets?.[mKey]?.[th]?.[lg];
          if (val) assetPaths.push([`assets.${mKey}.${th}.${lg}`, val]);
        }
      }
    }
    for (const [i, sc] of (prod.assets?.screenshots || []).entries()) {
      assetPaths.push([`assets.screenshots[${i}].src`, sc.src]);
      if (!platformIds.has(sc.platform)) {
        errors.push(`[${regEntry.id}] Screenshot ${sc.src} references unknown platform "${sc.platform}"`);
      }
    }

    for (const [label, rel] of assetPaths) {
      if (!rel) continue;
      if (!fs.existsSync(path.join(rootDir, rel))) {
        errors.push(`[${regEntry.id}] Missing local asset for ${label}: ${rel}`);
      }
    }

    // Page module CSS & JS existence + ownership check
    for (const key of ["pageCss", "pageJs"]) {
      const rel = prod.design?.[key];
      if (!rel) continue;
      const expectedPrefix = `./pages/${regEntry.id}/`;
      if (!rel.startsWith(expectedPrefix)) {
        errors.push(`[${regEntry.id}] design.${key} ("${rel}") violates isolation — must start with "${expectedPrefix}"`);
      }
      if (!fs.existsSync(path.join(rootDir, rel))) {
        errors.push(`[${regEntry.id}] Missing design.${key}: ${rel}`);
      }
    }
  }

  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = getArg("--root") || process.cwd();
  const productId = getArg("--product");
  const errors = validateProducts(root, productId);
  if (errors.length > 0) {
    console.error("PRODUCT VALIDATION FAILED:");
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`OK: Product configuration(s) valid${productId ? ` (${productId})` : " (all registered products)"}.`);
}
