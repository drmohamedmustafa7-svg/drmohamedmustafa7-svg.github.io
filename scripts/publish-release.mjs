import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { validateSchema, getArg, hasFlag } from "./schema-validator.mjs";

const LOCK_STALE_MS = 30_000;
const LOCK_MAX_WAIT_MS = 15_000;

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function acquireLock(lockPath) {
  const start = Date.now();
  let delay = 25;
  while (true) {
    try {
      const fd = fs.openSync(lockPath, "wx");
      fs.writeFileSync(fd, JSON.stringify({ pid: process.pid, at: new Date().toISOString() }));
      fs.closeSync(fd);
      return;
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
      // Recover stale lock if older than LOCK_STALE_MS
      try {
        const stat = fs.statSync(lockPath);
        if (Date.now() - stat.mtimeMs > LOCK_STALE_MS) {
          fs.unlinkSync(lockPath);
          continue;
        }
      } catch {
        continue;
      }
      if (Date.now() - start > LOCK_MAX_WAIT_MS) {
        throw new Error(`Timed out waiting for lock: ${lockPath}`);
      }
      await sleep(delay);
      delay = Math.min(delay * 2, 250);
    }
  }
}

function releaseLock(lockPath) {
  try {
    fs.unlinkSync(lockPath);
  } catch {
    // ignore if already removed
  }
}

function atomicWriteJson(targetPath, data) {
  const dir = path.dirname(targetPath);
  const tmpName = `.${path.basename(targetPath)}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  const tmpPath = path.join(dir, tmpName);
  const content = JSON.stringify(data, null, 2) + "\n";
  const fd = fs.openSync(tmpPath, "w");
  try {
    fs.writeFileSync(fd, content, "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmpPath, targetPath);
}

/**
 * Concurrency-safe atomic release publisher for a single product.
 * NEVER reads or writes any unrelated product file or homepage file.
 */
export async function publishRelease({ rootDir, productId, payload, upsert = false }) {
  if (!productId || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(productId)) {
    throw new Error(`Invalid productId: ${productId}`);
  }

  const productDir = path.join(rootDir, "products", productId);
  const productPath = path.join(productDir, "product.json");
  const releasesPath = path.join(productDir, "releases.json");
  const schemaPath = path.join(rootDir, "schemas/release.schema.json");
  const lockPath = path.join(productDir, ".release.lock");

  if (!fs.existsSync(productPath)) throw new Error(`Unknown product: ${productId} (${productPath} missing)`);
  if (!fs.existsSync(releasesPath)) throw new Error(`Missing releases file: ${releasesPath}`);

  const releaseSchema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  const product = JSON.parse(fs.readFileSync(productPath, "utf8"));
  const validPlatforms = new Set(product.platforms.map((p) => p.id));
  const editionToPlatform = new Map(product.editions.map((e) => [e.id, e.platform]));

  const incomingList = Array.isArray(payload) ? payload : [payload];
  if (incomingList.length === 0) throw new Error("Empty release payload");

  // Normalize incoming records before locking
  const normalized = incomingList.map((item) => {
    const rec = {
      channel: "stable",
      status: "current",
      isLatestForEdition: true,
      ...item,
      productId: item.productId || productId,
    };
    if (rec.productId !== productId) {
      throw new Error(`Payload productId "${rec.productId}" does not match target "${productId}"`);
    }
    if (!validPlatforms.has(rec.platform)) {
      throw new Error(`Unknown platform "${rec.platform}" for product "${productId}"`);
    }
    if (!editionToPlatform.has(rec.edition)) {
      throw new Error(`Unknown edition "${rec.edition}" for product "${productId}"`);
    }
    if (editionToPlatform.get(rec.edition) !== rec.platform) {
      throw new Error(`Platform "${rec.platform}" does not match edition "${rec.edition}" (${editionToPlatform.get(rec.edition)})`);
    }
    return rec;
  });

  await acquireLock(lockPath);
  try {
    const doc = JSON.parse(fs.readFileSync(releasesPath, "utf8"));
    let latestDate = doc.updatedAt || "1970-01-01";

    for (const rec of normalized) {
      const existingIdx = doc.releases.findIndex((r) => r.releaseId === rec.releaseId);
      if (existingIdx !== -1 && !upsert) {
        throw new Error(`Duplicate releaseId "${rec.releaseId}" (pass --upsert to replace)`);
      }

      // Archive previous current release for the exact same edition only
      if (rec.status === "current" && rec.isLatestForEdition) {
        for (const r of doc.releases) {
          if (r.edition === rec.edition && r.releaseId !== rec.releaseId && r.status === "current") {
            r.status = "archived";
            r.isLatestForEdition = false;
          }
        }
        doc.latestByEdition[rec.edition] = rec.releaseId;
      }

      if (existingIdx !== -1) {
        doc.releases[existingIdx] = rec;
      } else {
        // Place newest releases at the top for readability
        doc.releases.unshift(rec);
      }

      if (rec.releaseDate && rec.releaseDate > latestDate) {
        latestDate = rec.releaseDate;
      }
    }

    doc.updatedAt = latestDate;

    const schemaErrors = validateSchema(doc, releaseSchema, `${productId}.releases`);
    if (schemaErrors.length > 0) {
      throw new Error(`Resulting releases.json failed schema validation:\n  - ${schemaErrors.join("\n  - ")}`);
    }

    atomicWriteJson(releasesPath, doc);
    return {
      productId,
      releasesPath,
      updatedAt: doc.updatedAt,
      publishedIds: normalized.map((n) => n.releaseId),
    };
  } finally {
    releaseLock(lockPath);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rootDir = getArg("--root") || process.cwd();
  const productId = getArg("--product");
  const payloadPath = getArg("--payload");
  const upsert = hasFlag("--upsert");

  if (!productId || !payloadPath) {
    console.error("Usage: node scripts/publish-release.mjs --product <id> --payload <file.json> [--root <dir>] [--upsert]");
    process.exit(1);
  }

  const payload = JSON.parse(fs.readFileSync(payloadPath, "utf8"));
  const result = await publishRelease({ rootDir, productId, payload, upsert });
  console.log(`OK: Published ${result.publishedIds.join(", ")} for ${result.productId} -> ${result.releasesPath}`);
}
