import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getArg, hasFlag } from "./schema-validator.mjs";

function atomicWriteJson(targetPath, data) {
  const dir = path.dirname(targetPath);
  const tmpPath = path.join(dir, `.${path.basename(targetPath)}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  fs.renameSync(tmpPath, targetPath);
}

function mbNum(bytes) {
  return Math.round((bytes / (1024 * 1024)) * 100) / 100;
}

/**
 * Safely syncs ONE product's legacy auto-updater manifest(s) under ./updates/
 * from products/<id>/releases.json.
 * Refuses to overwrite Space Browser's combined legacy manifest if Windows
 * and Android versions do not match (prevents serving HTTP 404 APKs).
 */
async function main() {
  const rootDir = getArg("--root") || process.cwd();
  const productId = getArg("--product");
  const allowMixed = hasFlag("--allow-mixed");
  if (!productId) {
    console.error("Usage: node scripts/sync-legacy-updates.mjs --product <id> [--allow-mixed]");
    process.exit(1);
  }

  const releasesPath = path.join(rootDir, "products", productId, "releases.json");
  if (!fs.existsSync(releasesPath)) {
    throw new Error(`Missing releases file: ${releasesPath}`);
  }
  const doc = JSON.parse(fs.readFileSync(releasesPath, "utf8"));
  const byId = new Map(doc.releases.map((r) => [r.releaseId, r]));
  const latest = (editionId) => byId.get(doc.latestByEdition[editionId]) || null;

  if (productId === "pdf-planet") {
    const s = latest("windows-setup");
    const p = latest("windows-portable");
    const a = latest("android-apk");
    if (!s || !p || !a) throw new Error("Missing one or more PDF Planet current editions");
    const out = {
      version: s.version,
      apk_version: a.version,
      release_date: s.releaseDate,
      download_url: s.downloadUrl,
      portable_url: p.downloadUrl,
      apk_url: a.downloadUrl,
      sha256: s.sha256,
      portable_sha256: p.sha256,
      apk_sha256: a.sha256,
      size_mb: mbNum(s.fileSizeBytes),
      portable_size_mb: mbNum(p.fileSizeBytes),
      apk_size_mb: mbNum(a.fileSizeBytes),
      notes_ar: s.changelog.ar,
      notes_en: s.changelog.en,
    };
    atomicWriteJson(path.join(rootDir, "updates/pdf-planet.json"), out);
    console.log("OK: Synced updates/pdf-planet.json");
  } else if (productId === "magic-download-manager") {
    const f = latest("windows-full-setup");
    const l = latest("windows-lite-setup");
    const p = latest("windows-portable");
    if (!f) throw new Error("Missing MDM Full Setup current release");
    const out = {
      app_id: "magic-download-manager",
      name: "Magic Download Manager",
      version: f.version,
      release_date: f.releaseDate,
      url: f.downloadUrl,
      sha256: f.sha256,
      size_mb: mbNum(f.fileSizeBytes),
      lite_url: l ? l.downloadUrl : "",
      portable_url: p ? p.downloadUrl : "",
      notes_ar: f.changelog.ar,
      notes_en: f.changelog.en,
    };
    atomicWriteJson(path.join(rootDir, "updates/mdm.json"), out);
    console.log("OK: Synced updates/mdm.json");
  } else if (productId === "star-player") {
    const pc = latest("windows-setup");
    const a64 = latest("android-arm64");
    const uni = latest("android-universal");
    if (pc) {
      atomicWriteJson(path.join(rootDir, "updates/star-player-pc.json"), {
        app_id: "star-player-pc",
        name: "Star Player",
        version: pc.version,
        release_date: pc.releaseDate,
        download_url: pc.downloadUrl,
        url: pc.downloadUrl,
        sha256: pc.sha256,
        size_mb: Math.round((pc.fileSizeBytes / (1024 * 1024)) * 10) / 10,
        notes_ar: pc.changelog.ar,
        notes_en: pc.changelog.en,
      });
    }
    if (a64 && uni) {
      atomicWriteJson(path.join(rootDir, "updates/star-studio-android.json"), {
        app_id: "star-studio-android",
        name: "Star Player",
        version: a64.version,
        release_date: a64.releaseDate,
        apk_arm64_url: a64.downloadUrl,
        sha256_arm64: a64.sha256,
        size_arm64_mb: Math.round((a64.fileSizeBytes / (1024 * 1024)) * 10) / 10,
        apk_universal_url: uni.downloadUrl,
        sha256_universal: uni.sha256,
        size_universal_mb: Math.round((uni.fileSizeBytes / (1024 * 1024)) * 10) / 10,
        notes_ar: a64.changelog.ar,
        notes_en: a64.changelog.en,
      });
    }
    console.log("OK: Synced Star Player legacy update manifests");
  } else if (productId === "space-browser") {
    const ws = latest("windows-setup");
    const wp = latest("windows-portable");
    const aa = latest("android-arm64");
    const au = latest("android-universal");
    if (!ws || !wp || !aa || !au) throw new Error("Missing one or more Space Browser current editions");
    if (ws.version !== aa.version && !allowMixed) {
      throw new Error(
        `Refusing to overwrite updates/space-browser.json because Windows (${ws.version}) != Android (${aa.version}). ` +
        `Upload matching APKs first or pass --allow-mixed deliberately.`
      );
    }
    const base = {
      app_id: "space-browser",
      name: "Space Browser",
      version: ws.version,
      apk_version: aa.version,
      release_date: ws.releaseDate,
      download_url: ws.downloadUrl,
      url: ws.downloadUrl,
      portable_url: wp.downloadUrl,
      apk_url: aa.downloadUrl,
      apk_universal_url: au.downloadUrl,
      sha256: ws.sha256,
      portable_sha256: wp.sha256,
      apk_sha256: aa.sha256,
      apk_universal_sha256: au.sha256,
      size_mb: mbNum(ws.fileSizeBytes),
      portable_size_mb: mbNum(wp.fileSizeBytes),
      apk_size_mb: mbNum(aa.fileSizeBytes),
      apk_universal_size_mb: mbNum(au.fileSizeBytes),
      notes_ar: ws.changelog.ar,
      notes_en: ws.changelog.en,
    };
    atomicWriteJson(path.join(rootDir, "updates/space-browser.json"), base);
    atomicWriteJson(path.join(rootDir, "updates/space-browser-beta.json"), { ...base, channel: "beta" });
    console.log("OK: Synced Space Browser legacy update manifests");
  } else {
    console.log(`No legacy updater manifest mapping for "${productId}".`);
  }
}

main().catch((err) => {
  console.error("LEGACY SYNC FAILED:", err.message);
  process.exit(1);
});
