import fs from "node:fs";
import path from "node:path";
import { validateSchema, getArg } from "./schema-validator.mjs";

export function validateRegistry(rootDir = process.cwd()) {
  const errors = [];
  const schemaPath = path.join(rootDir, "schemas/registry.schema.json");
  const registryPath = path.join(rootDir, "docs/product-management/PRODUCT_REGISTRY.json");

  if (!fs.existsSync(schemaPath)) return [`Missing schema: ${schemaPath}`];
  if (!fs.existsSync(registryPath)) return [`Missing registry: ${registryPath}`];

  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  let registry;
  try {
    registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
  } catch (err) {
    return [`Invalid JSON in PRODUCT_REGISTRY.json: ${err.message}`];
  }

  errors.push(...validateSchema(registry, schema, "registry"));

  const seenIds = new Set();
  const seenRoutes = new Set();
  const seenOrders = new Set();

  for (const prod of registry.products || []) {
    if (seenIds.has(prod.id)) {
      errors.push(`Duplicate product id in registry: "${prod.id}"`);
    }
    seenIds.add(prod.id);

    if (seenRoutes.has(prod.route)) {
      errors.push(`Duplicate product route in registry: "${prod.route}"`);
    }
    seenRoutes.add(prod.route);

    if (seenOrders.has(prod.order)) {
      errors.push(`Duplicate product order (${prod.order}) in registry for "${prod.id}"`);
    }
    seenOrders.add(prod.order);

    // Verify referenced files & dirs exist on disk
    const checkPaths = [
      ["productFile", prod.productFile],
      ["releasesFile", prod.releasesFile],
      ["route", prod.route],
      ["dataDir", prod.dataDir],
      ["pageModuleDir", prod.pageModuleDir],
    ];
    for (const [label, rel] of checkPaths) {
      if (!rel) continue;
      const abs = path.join(rootDir, rel);
      if (!fs.existsSync(abs)) {
        errors.push(`Registry product "${prod.id}" references missing ${label}: ${rel}`);
      }
    }

    for (const leg of prod.legacyRoutes || []) {
      const abs = path.join(rootDir, leg);
      if (!fs.existsSync(abs)) {
        errors.push(`Registry product "${prod.id}" references missing legacyRoute: ${leg}`);
      }
    }

    for (const man of prod.legacyUpdateManifests || []) {
      const abs = path.join(rootDir, man);
      if (!fs.existsSync(abs)) {
        errors.push(`Registry product "${prod.id}" references missing legacyUpdateManifest: ${man}`);
      }
    }
  }

  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = getArg("--root") || process.cwd();
  const errors = validateRegistry(root);
  if (errors.length > 0) {
    console.error("REGISTRY VALIDATION FAILED:");
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  const reg = JSON.parse(fs.readFileSync(path.join(root, "docs/product-management/PRODUCT_REGISTRY.json"), "utf8"));
  console.log(`OK: PRODUCT_REGISTRY.json valid (${reg.products.length} registered products).`);
}
