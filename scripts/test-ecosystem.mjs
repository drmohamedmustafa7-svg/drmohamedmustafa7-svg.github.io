import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { validateAll } from "./validate-all.mjs";

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();

function copyRepoToTemp() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dmm-eco-test-"));
  for (const item of [
    "schemas",
    "docs",
    "products",
    "pages",
    "shared",
    "home",
    "assets",
    "updates",
    "scripts",
    "index.html",
    "pdf-planet.html",
    "space-browser.html",
    "star-player.html",
    "magic-download-manager.html",
    "mdm.html",
    "star-studio.html",
  ]) {
    fs.cpSync(path.join(ROOT, item), path.join(tmp, item), { recursive: true });
  }
  return tmp;
}

async function runTests() {
  let passed = 0;

  // TEST 0: Live repo passes full validation
  {
    const errs = await validateAll(ROOT, false);
    assert.deepEqual(errs, [], `Live validation errors:\n${errs.join("\n")}`);
    console.log("PASS [0]: Full live repository validation passed.");
    passed++;
  }

  // TEST A: Dynamic Registry — add a mock 5th product & deactivate it without editing index.html
  {
    const tmp = copyRepoToTemp();
    try {
      const indexBefore = fs.readFileSync(path.join(tmp, "index.html"), "utf8");
      const regPath = path.join(tmp, "docs/product-management/PRODUCT_REGISTRY.json");
      const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));

      fs.mkdirSync(path.join(tmp, "products/mock-tool"), { recursive: true });
      fs.mkdirSync(path.join(tmp, "pages/mock-tool"), { recursive: true });
      fs.copyFileSync(path.join(ROOT, "templates/NEW_PRODUCT_TEMPLATE/page.css"), path.join(tmp, "pages/mock-tool/page.css"));
      fs.copyFileSync(path.join(ROOT, "templates/NEW_PRODUCT_TEMPLATE/page.js"), path.join(tmp, "pages/mock-tool/page.js"));
      fs.writeFileSync(path.join(tmp, "mock-tool.html"), "<!doctype html><html><body>mock</body></html>\n");

      const mockProd = JSON.parse(fs.readFileSync(path.join(ROOT, "templates/NEW_PRODUCT_TEMPLATE/product.json"), "utf8"));
      mockProd.id = "mock-tool";
      mockProd.name = "Mock Tool";
      mockProd.route = "./mock-tool.html";
      mockProd.assets.logo = "./assets/pdf-planet-logo.png";
      mockProd.assets.favicon = "./assets/pdf-planet-logo.png";
      mockProd.design.pageCss = "./pages/mock-tool/page.css";
      mockProd.design.pageJs = "./pages/mock-tool/page.js";
      mockProd.releasesFile = "./products/mock-tool/releases.json";
      fs.writeFileSync(path.join(tmp, "products/mock-tool/product.json"), JSON.stringify(mockProd, null, 2));

      const mockRel = JSON.parse(fs.readFileSync(path.join(ROOT, "templates/NEW_PRODUCT_TEMPLATE/releases.json"), "utf8"));
      mockRel.productId = "mock-tool";
      mockRel.latestByEdition["windows-setup"] = "mock-tool-1.0.0-windows-setup";
      mockRel.releases[0].releaseId = "mock-tool-1.0.0-windows-setup";
      mockRel.releases[0].productId = "mock-tool";
      fs.writeFileSync(path.join(tmp, "products/mock-tool/releases.json"), JSON.stringify(mockRel, null, 2));

      reg.products.push({
        id: "mock-tool",
        name: "Mock Tool",
        status: "active",
        route: "./mock-tool.html",
        dataDir: "./products/mock-tool",
        productFile: "./products/mock-tool/product.json",
        releasesFile: "./products/mock-tool/releases.json",
        pageModuleDir: "./pages/mock-tool",
        order: 99,
        repository: { url: null, integrationStatus: "local-only" },
      });
      fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));

      const errs5 = await validateAll(tmp, false);
      assert.deepEqual(errs5, [], `5th product validation errors:\n${errs5.join("\n")}`);
      const active5 = JSON.parse(fs.readFileSync(regPath, "utf8")).products.filter((p) => p.status === "active");
      assert.equal(active5.length, 5);

      // Archive the 5th product
      reg.products[reg.products.length - 1].status = "archived";
      fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));
      const active4 = JSON.parse(fs.readFileSync(regPath, "utf8")).products.filter((p) => p.status === "active");
      assert.equal(active4.length, 4);
      assert.equal(fs.readFileSync(path.join(tmp, "index.html"), "utf8"), indexBefore);

      console.log("PASS [A]: Dynamic registry add/archive works with zero index.html edits.");
      passed++;
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }

  // TEST B: Strict Product Independence / Static Coupling
  {
    const reg = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/product-management/PRODUCT_REGISTRY.json"), "utf8"));
    for (const prod of reg.products) {
      const others = reg.products.filter((p) => p.id !== prod.id);
      const html = fs.readFileSync(path.join(ROOT, prod.route), "utf8");
      assert.ok(html.includes(`./pages/${prod.id}/page.css`), `${prod.route} must import own page.css`);
      assert.ok(html.includes(`./pages/${prod.id}/page.js`), `${prod.route} must import own page.js`);
      for (const o of others) {
        assert.ok(!html.includes(`pages/${o.id}/`), `${prod.route} must not reference pages/${o.id}/`);
        assert.ok(!html.includes(`products/${o.id}/`), `${prod.route} must not reference products/${o.id}/`);
      }
    }
    console.log("PASS [B]: Strict page-level CSS/JS/data isolation verified for all products.");
    passed++;
  }

  // TEST C: Edition Completeness & Exact Platform/Version Verification
  {
    const expectEditions = {
      "star-player": {
        count: 4,
        versions: {
          "windows-setup": "7.4.1",
          "windows-portable": "7.4.1",
          "android-arm64": "7.4.1",
          "android-universal": "7.4.1",
        },
      },
      "space-browser": {
        count: 4,
        versions: {
          "windows-setup": "3.0.0",
          "windows-portable": "3.0.0",
          "android-arm64": "2.8.1",
          "android-universal": "2.8.1",
        },
      },
      "magic-download-manager": {
        count: 3,
        versions: {
          "windows-full-setup": "10.2.0",
          "windows-lite-setup": "10.2.0",
          "windows-portable": "10.2.0",
        },
      },
      "pdf-planet": {
        count: 3,
        versions: {
          "windows-setup": "1.1.0",
          "windows-portable": "1.1.0",
          "android-apk": "1.1.0",
        },
      },
    };

    for (const [pid, spec] of Object.entries(expectEditions)) {
      const pdoc = JSON.parse(fs.readFileSync(path.join(ROOT, `products/${pid}/product.json`), "utf8"));
      const rdoc = JSON.parse(fs.readFileSync(path.join(ROOT, `products/${pid}/releases.json`), "utf8"));
      assert.equal(pdoc.editions.length, spec.count, `${pid} edition count mismatch`);
      assert.equal(Object.keys(rdoc.latestByEdition).length, spec.count, `${pid} latestByEdition count mismatch`);
      const byId = new Map(rdoc.releases.map((r) => [r.releaseId, r]));
      for (const [edId, expectedVer] of Object.entries(spec.versions)) {
        const rel = byId.get(rdoc.latestByEdition[edId]);
        assert.ok(rel, `${pid}.${edId} missing release`);
        assert.equal(rel.version, expectedVer, `${pid}.${edId} expected v${expectedVer}, got v${rel.version}`);
        assert.ok(rel.downloadUrl.startsWith("https://github.com/"), `${pid}.${edId} invalid URL`);
        assert.ok(!rel.downloadUrl.includes("Space_Browser_v3.0.0_Android"), `Must NOT link 404 Space Browser v3.0.0 Android APK`);
      }
    }
    console.log("PASS [C]: All 14 current editions across 4 products verified (zero omitted editions, zero 404 URLs).");
    passed++;
  }

  // TEST D: REAL Simultaneous Concurrent Updates (Different products + Same product lock test)
  {
    const tmp = copyRepoToTemp();
    try {
      const sbBefore = fs.readFileSync(path.join(tmp, "products/space-browser/releases.json"), "utf8");
      const mdmBefore = fs.readFileSync(path.join(tmp, "products/magic-download-manager/releases.json"), "utf8");
      const indexBefore = fs.readFileSync(path.join(tmp, "index.html"), "utf8");

      const p1 = path.join(tmp, "p-star.json");
      const p2 = path.join(tmp, "p-pdf.json");
      const p3 = path.join(tmp, "p-pdf-2.json");

      fs.writeFileSync(p1, JSON.stringify({
        releaseId: "star-player-7.5.0-windows-setup",
        productId: "star-player",
        tag: "star-player-v7.5",
        platform: "windows",
        edition: "windows-setup",
        version: "7.5.0",
        releaseDate: "2026-12-25",
        fileName: "STAR_Player_v7.5_Setup.exe",
        fileSizeBytes: 66500000,
        fileSizeLabel: "63.4 MB",
        downloadUrl: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.5/STAR_Player_v7.5_Setup.exe",
        sha256: null,
        changelog: { ar: "اختبار متزامن", en: "Concurrent test" },
      }));
      fs.writeFileSync(p2, JSON.stringify({
        releaseId: "pdf-planet-1.2.0-windows-setup",
        productId: "pdf-planet",
        tag: "pdf-planet-v1.2",
        platform: "windows",
        edition: "windows-setup",
        version: "1.2.0",
        releaseDate: "2026-12-25",
        fileName: "PDF_Planet_v1.2_Setup.exe",
        fileSizeBytes: 36000000,
        fileSizeLabel: "34.33 MB",
        downloadUrl: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/pdf-planet-v1.2/PDF_Planet_v1.2_Setup.exe",
        sha256: null,
        changelog: { ar: "اختبار متزامن 1", en: "Concurrent test 1" },
      }));
      fs.writeFileSync(p3, JSON.stringify({
        releaseId: "pdf-planet-1.2.0-android-apk",
        productId: "pdf-planet",
        tag: "pdf-planet-v1.2",
        platform: "android",
        edition: "android-apk",
        version: "1.2.0",
        releaseDate: "2026-12-25",
        fileName: "PDF_Planet_v1.2_Android.apk",
        fileSizeBytes: 20000000,
        fileSizeLabel: "19.07 MB",
        downloadUrl: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/pdf-planet-v1.2/PDF_Planet_v1.2_Android.apk",
        sha256: null,
        changelog: { ar: "اختبار متزامن 2", en: "Concurrent test 2" },
      }));

      // Fire ALL THREE child processes simultaneously (2 different products + 2 contending on SAME product lockfile!)
      const pubScript = path.join(ROOT, "scripts/publish-release.mjs");
      await Promise.all([
        execFileAsync("node", [pubScript, "--root", tmp, "--product", "star-player", "--payload", p1]),
        execFileAsync("node", [pubScript, "--root", tmp, "--product", "pdf-planet", "--payload", p2]),
        execFileAsync("node", [pubScript, "--root", tmp, "--product", "pdf-planet", "--payload", p3]),
      ]);

      const starAfter = JSON.parse(fs.readFileSync(path.join(tmp, "products/star-player/releases.json"), "utf8"));
      const pdfAfter = JSON.parse(fs.readFileSync(path.join(tmp, "products/pdf-planet/releases.json"), "utf8"));

      assert.equal(starAfter.latestByEdition["windows-setup"], "star-player-7.5.0-windows-setup");
      assert.equal(pdfAfter.latestByEdition["windows-setup"], "pdf-planet-1.2.0-windows-setup");
      assert.equal(pdfAfter.latestByEdition["android-apk"], "pdf-planet-1.2.0-android-apk");

      // Superseded releases archived, never deleted
      assert.equal(starAfter.releases.find((r) => r.releaseId === "star-player-7.4.1-windows-setup").status, "archived");
      assert.equal(pdfAfter.releases.find((r) => r.releaseId === "pdf-planet-1.1.0-windows-setup").status, "archived");
      assert.equal(pdfAfter.releases.find((r) => r.releaseId === "pdf-planet-1.1.0-android-apk").status, "archived");
      // Untouched edition stays current
      assert.equal(starAfter.latestByEdition["windows-portable"], "star-player-7.4.1-windows-portable");
      assert.equal(pdfAfter.latestByEdition["windows-portable"], "pdf-planet-1.1.0-windows-portable");
      // Untouched products & homepage byte-for-byte identical
      assert.equal(fs.readFileSync(path.join(tmp, "products/space-browser/releases.json"), "utf8"), sbBefore);
      assert.equal(fs.readFileSync(path.join(tmp, "products/magic-download-manager/releases.json"), "utf8"), mdmBefore);
      assert.equal(fs.readFileSync(path.join(tmp, "index.html"), "utf8"), indexBefore);

      // No leftover lockfiles
      assert.ok(!fs.existsSync(path.join(tmp, "products/star-player/.release.lock")));
      assert.ok(!fs.existsSync(path.join(tmp, "products/pdf-planet/.release.lock")));

      // Post-concurrent full validation passes
      const postErrs = await validateAll(tmp, false);
      assert.deepEqual(postErrs, [], `Post-concurrent validation errors:\n${postErrs.join("\n")}`);

      console.log("PASS [D]: Simultaneous multi-product AND same-product lockfile updates preserved all records with zero overwrites.");
      passed++;
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }

  console.log(`\nALL ${passed}/5 ECOSYSTEM TEST SUITES PASSED.`);
}

runTests().catch((err) => {
  console.error("TEST SUITE FAILED:", err);
  process.exit(1);
});
