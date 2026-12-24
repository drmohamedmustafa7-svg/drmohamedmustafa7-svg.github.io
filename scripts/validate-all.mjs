import fs from "node:fs";
import path from "node:path";
import { validateRegistry } from "./validate-registry.mjs";
import { validateProducts } from "./validate-products.mjs";
import { validateReleases } from "./validate-releases.mjs";
import { getArg, hasFlag } from "./schema-validator.mjs";

const FORBIDDEN_COUNT_PATTERNS = [
  { label: "Arabic hardcoded 4 apps", re: /أربعة\s+برامج/g },
  { label: "Arabic hardcoded 3 apps", re: /ثلاثة\s+برامج/g },
  { label: "Arabic hardcoded 5 apps", re: /خمسة\s+برامج/g },
  { label: "Arabic hardcoded edition count", re: /(?:الـ\s*)?\d+\s*إصدارات|ثلاث\s+نسخ\s+رسمية/g },
  { label: "English hardcoded program count", re: /\b[345]\s+(?:Programs|Apps|Applications)\b/gi },
  { label: "English hardcoded word program count", re: /\b(?:Three|Four|Five)\s+(?:connected\s+)?(?:apps|programs|applications)\b/gi },
  { label: "English hardcoded edition count", re: /\b[2345]\s+Official\s+Editions\b|\bThree\s+official\s+editions\b/gi },
];

export async function validateAll(rootDir = process.cwd(), checkUrls = false) {
  const errors = [];

  errors.push(...validateRegistry(rootDir));
  errors.push(...validateProducts(rootDir));
  errors.push(...(await validateReleases(rootDir, null, checkUrls)));

  const registryPath = path.join(rootDir, "docs/product-management/PRODUCT_REGISTRY.json");
  if (!fs.existsSync(registryPath)) return errors;
  const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
  const productIds = registry.products.map((p) => p.id);

  // Check active HTML pages for hardcoded counts
  const activeHtmlFiles = ["index.html", ...registry.products.map((p) => p.route.replace(/^\.\//, ""))];
  for (const rel of activeHtmlFiles) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, "utf8");
    for (const pat of FORBIDDEN_COUNT_PATTERNS) {
      const m = text.match(pat.re);
      if (m) errors.push(`[static-counts] ${rel} contains ${pat.label}: ${JSON.stringify(m)}`);
    }
  }

  // Check strict page isolation: each product HTML/JS/CSS may reference ONLY shared/, assets/, products/<self>/, pages/<self>/
  for (const prod of registry.products) {
    const otherIds = productIds.filter((id) => id !== prod.id);
    const ownedFiles = [
      prod.route.replace(/^\.\//, ""),
      `pages/${prod.id}/page.css`,
      `pages/${prod.id}/page.js`,
    ];
    for (const rel of ownedFiles) {
      const abs = path.join(rootDir, rel);
      if (!fs.existsSync(abs)) continue;
      const content = fs.readFileSync(abs, "utf8");
      for (const pat of FORBIDDEN_COUNT_PATTERNS) {
        const m = content.match(pat.re);
        if (m) errors.push(`[static-counts] ${rel} contains ${pat.label}: ${JSON.stringify(m)}`);
      }
      for (const otherId of otherIds) {
        const crossRefs = [
          new RegExp(`pages/${otherId}/`),
          new RegExp(`products/${otherId}/`),
        ];
        for (const cre of crossRefs) {
          if (cre.test(content)) {
            errors.push(`[isolation] ${rel} illegally references unrelated product "${otherId}"`);
          }
        }
      }
    }
  }

  // Also scan home/home.js for hardcoded counts
  const homeJs = path.join(rootDir, "home/home.js");
  if (fs.existsSync(homeJs)) {
    const content = fs.readFileSync(homeJs, "utf8");
    for (const pat of FORBIDDEN_COUNT_PATTERNS) {
      const m = content.match(pat.re);
      if (m) errors.push(`[static-counts] home/home.js contains ${pat.label}: ${JSON.stringify(m)}`);
    }
  }

  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = getArg("--root") || process.cwd();
  const checkUrls = hasFlag("--check-urls");
  const errors = await validateAll(root, checkUrls);
  if (errors.length > 0) {
    console.error("ECOSYSTEM VALIDATION FAILED:");
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`OK: Full ecosystem validation passed${checkUrls ? " (including live URL checks)" : ""}.`);
}
