(() => {
  "use strict";

  const I18N = {
    ar: {
      pageTitle: "DMM — مركز تحميل وتحديث البرامج الرسمي",
      brandTitle: "مركز برامج DMM",
      brandSub: "Dr. Mohamed Moustafa",
      navApps: "البرامج",
      navAutoUpdate: "التحديث التلقائي",
      heroBadge: "بوابة التحميل الرسمية — إصدارات محدثة تلقائياً",
      heroTitle: "برامج DMM للكمبيوتر والأندرويد",
      heroDesc:
        "حمّل أحدث الإصدارات الرسمية من Magic Download Manager و STAR Player و STAR Studio مباشرة. كل برنامج مزوّد بنظام تحديث تلقائي مدمج يوصلك آخر نسخة فوراً بدون أي خطوات يدوية.",
      statApps: "3 تطبيقات رسمية",
      statAppsSub: "ويندوز x64 وأندرويد",
      statVerify: "فحص SHA-256",
      statVerifySub: "تحقق تلقائي من سلامة الملفات",
      statAuto: "تحديث تلقائي مدمج",
      statAutoSub: "إشعار وتثبيت بضغطة واحدة",
      appsHeading: "التطبيقات المتاحة للتحميل",
      appsSubheading: "يتم جلب أرقام الإصدارات وروابط التحميل والـ SHA-256 مباشرة من ملفات التحديث الرسمية.",
      win64: "Windows x64",
      androidTv: "Android & TV",
      pureBadge: "Pure Edition",
      autoBadge: "تحديث تلقائي مدمج",
      mdmDesc:
        "مدير تحميل فائق السرعة مكتوب بـ C++ يدعم التحميل المتعدد الأجزاء، قوائم الفيديو HLS/DASH، وتكامل إضافات المتصفحات.",
      starPcDesc:
        "مشغل وسائط احترافي للكمبيوتر بواجهة Direct2D فائقة السلاسة ومحرك libmpv لتشغيل كل الصيغ والراديو والقنوات بدقة عالية.",
      starAndroidDesc:
        "مشغل الوسائط الشامل للهواتف وشاشات Android TV وواجهة السيارة مع Media3 + FFmpeg ونظام التحديث المباشر من داخل التطبيق.",
      downloadSetup: "تحميل المثبت (Setup)",
      liteSetup: "نسخة Lite",
      portableZip: "نسخة محمولة ZIP",
      downloadSetupWin: "تحميل مثبت ويندوز (Setup.exe)",
      downloadArm64: "تحميل APK (ARM64 — موصى به للهواتف)",
      downloadUniversal: "تحميل النسخة الشاملة (Universal APK)",
      copy: "نسخ",
      copied: "تم النسخ!",
      howHeading: "كيف يعمل التحديث التلقائي؟",
      howSubheading: "للمستخدمين: لا داعي للبحث عن نسخ جديدة أو حذف البرنامج القديم وإعادة تثبيته يدوياً.",
      step1Title: "فحص تلقائي عند التشغيل",
      step1Desc: "عند فتح أي برنامج من برامج DMM، يتحقق بهدوء في الخلفية من وجود إصدار أحدث دون أي تأثير على سرعة الفتح.",
      step2Title: "إشعار وملاحظات الإصدار",
      step2Desc: "عند توفر تحديث جديد، تظهر لك نافذة واضحة برقم النسخة الجديدة وأهم المميزات وحجم الملف.",
      step3Title: "تحميل وتثبيت آمن بضغطة",
      step3Desc: "يتم تحميل التحديث والتحقق من بصمة SHA-256 تلقائياً ثم تثبيته مع الحفاظ على كافة إعداداتك وبياناتك.",
      footerCopy: "جميع الحقوق محفوظة لـ Dr. Mohamed Moustafa"
    },
    en: {
      pageTitle: "DMM — Official Software Portal & Auto-Updates",
      brandTitle: "DMM Software Hub",
      brandSub: "Dr. Mohamed Moustafa",
      navApps: "Apps",
      navAutoUpdate: "Auto-Update",
      heroBadge: "Official Release Portal — Always Up To Date",
      heroTitle: "DMM Apps for Windows & Android",
      heroDesc:
        "Download the latest official releases of Magic Download Manager, STAR Player, and STAR Studio directly. Every app includes a built-in auto-updater for seamless 1-click updates.",
      statApps: "3 Official Apps",
      statAppsSub: "Windows x64 & Android",
      statVerify: "SHA-256 Verified",
      statVerifySub: "Automatic integrity checks",
      statAuto: "Built-in Auto-Update",
      statAutoSub: "In-app alert & 1-click install",
      appsHeading: "Available Downloads",
      appsSubheading: "Versions, release notes, sizes, and SHA-256 hashes are loaded live from the official update feeds.",
      win64: "Windows x64",
      androidTv: "Android & TV",
      pureBadge: "Pure Edition",
      autoBadge: "Built-in Auto-Update",
      mdmDesc:
        "Ultra-fast native C++ download manager featuring multi-connection acceleration, HLS/DASH stream capture, and browser extensions.",
      starPcDesc:
        "High-performance Windows media player powered by Direct2D and libmpv for local media, radio, and playlists.",
      starAndroidDesc:
        "All-in-one Android phone, TV & car media studio with Media3 + FFmpeg and seamless in-app automatic updates.",
      downloadSetup: "Download Installer (Setup)",
      liteSetup: "Lite Setup",
      portableZip: "Portable ZIP",
      downloadSetupWin: "Download Windows Setup (.exe)",
      downloadArm64: "Download APK (ARM64 — Recommended)",
      downloadUniversal: "Download Universal APK",
      copy: "Copy",
      copied: "Copied!",
      howHeading: "How Built-in Auto-Update Works",
      howSubheading: "No need to hunt for new versions or manually uninstall and reinstall.",
      step1Title: "Silent Startup Check",
      step1Desc: "When you launch any DMM app, it quietly checks for a newer release in the background without slowing startup.",
      step2Title: "Clear Release Notes",
      step2Desc: "When an update is available, you see the new version number, changelog, and download size.",
      step3Title: "Verified 1-Click Install",
      step3Desc: "The installer or APK downloads safely, passes SHA-256 verification, and updates while keeping your settings.",
      footerCopy: "All rights reserved — Dr. Mohamed Moustafa"
    }
  };

  const FALLBACK_MANIFESTS = {
    mdm: {
      version: "10.2.0",
      release_date: "2026-12-18",
      url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Setup.exe",
      lite_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Lite-Setup.exe",
      portable_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Portable.zip",
      sha256: "",
      size_mb: 0,
      notes_ar: "الإصدار الرسمي 10.2 مع نظام التحديث التلقائي المدمج وتكامل المتصفحات.",
      notes_en: "Official v10.2 release with built-in automatic updates and browser integration."
    },
    starPc: {
      version: "4.0.0",
      release_date: "2026-12-18",
      download_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v4.0/STAR_Player_4.0_Pure_Setup.exe",
      sha256: "",
      size_mb: 0,
      notes_ar: "الإصدار النقي 4.0 للكمبيوتر مع محرك libmpv ونظام التحديث التلقائي.",
      notes_en: "STAR Player 4.0 Pure for Windows with libmpv engine and built-in auto-updater."
    },
    starAndroid: {
      version: "7.0",
      release_date: "2026-12-18",
      apk_arm64_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-studio-v7.0/STAR_Studio_v7.0_Pure_arm64.apk",
      sha256_arm64: "",
      size_arm64_mb: 0,
      apk_universal_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-studio-v7.0/STAR_Studio_v7.0_Pure_Universal.apk",
      sha256_universal: "",
      size_universal_mb: 0,
      notes_ar: "الإصدار النقي 7.0 للأندرويد (الهواتف والشاشات) مع نظام التحديث التلقائي.",
      notes_en: "STAR Studio 7.0 Pure for Android phones & TVs with built-in auto-updater."
    }
  };

  let currentLang = localStorage.getItem("dmm_lang") === "en" ? "en" : "ar";
  const manifests = {
    mdm: FALLBACK_MANIFESTS.mdm,
    starPc: FALLBACK_MANIFESTS.starPc,
    starAndroid: FALLBACK_MANIFESTS.starAndroid
  };

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function setHref(id, url) {
    const el = document.getElementById(id);
    if (!el) return;
    if (url && typeof url === "string") {
      el.href = url;
      el.classList.remove("is-disabled");
    } else {
      el.href = "#";
      el.classList.add("is-disabled");
    }
  }

  function formatSize(mb) {
    const n = Number(mb);
    return Number.isFinite(n) && n > 0 ? `${n.toFixed(1)} MB` : "Latest";
  }

  function renderManifests() {
    const m = manifests.mdm || FALLBACK_MANIFESTS.mdm;
    setText("mdm-version", `v${m.version || "10.2.0"}`);
    setText("mdm-date", m.release_date || "—");
    setText("mdm-size", formatSize(m.size_mb));
    setText("mdm-notes", currentLang === "ar" ? (m.notes_ar || m.notes_en || "") : (m.notes_en || m.notes_ar || ""));
    setText("mdm-hash", `SHA-256: ${m.sha256 || "Pending"}`);
    setHref("mdm-primary-btn", m.url || m.download_url);
    setHref("mdm-lite-btn", m.lite_url);
    setHref("mdm-portable-btn", m.portable_url);

    const p = manifests.starPc || FALLBACK_MANIFESTS.starPc;
    setText("star-pc-version", `v${p.version || "4.0.0"}`);
    setText("star-pc-date", p.release_date || "—");
    setText("star-pc-size", formatSize(p.size_mb));
    setText("star-pc-notes", currentLang === "ar" ? (p.notes_ar || p.notes_en || "") : (p.notes_en || p.notes_ar || ""));
    setText("star-pc-hash", `SHA-256: ${p.sha256 || "Pending"}`);
    setHref("star-pc-primary-btn", p.download_url || p.url);

    const a = manifests.starAndroid || FALLBACK_MANIFESTS.starAndroid;
    setText("star-android-version", `v${a.version || "7.0"}`);
    setText("star-android-date", a.release_date || "—");
    const aSize = Number(a.size_arm64_mb) > 0
      ? `${Number(a.size_arm64_mb).toFixed(1)} MB (ARM64)`
      : formatSize(a.size_universal_mb);
    setText("star-android-size", aSize);
    setText("star-android-notes", currentLang === "ar" ? (a.notes_ar || a.notes_en || "") : (a.notes_en || a.notes_ar || ""));
    setText("star-android-hash-arm64", `ARM64 SHA-256: ${a.sha256_arm64 || "Pending"}`);
    setText("star-android-hash-uni", `Universal SHA-256: ${a.sha256_universal || "Pending"}`);
    setHref("star-android-arm64-btn", a.apk_arm64_url);
    setHref("star-android-uni-btn", a.apk_universal_url);
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    localStorage.setItem("dmm_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    const dict = I18N[currentLang];
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });
    const toggleBtn = document.getElementById("langToggle");
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === "ar" ? "EN" : "عربي";
    }
    renderManifests();
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  async function fetchManifest(path, fallback) {
    try {
      const res = await fetch(`${path}?v=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return fallback;
      const data = await res.json();
      return data && typeof data === "object" ? data : fallback;
    } catch {
      return fallback;
    }
  }

  async function init() {
    applyLang(currentLang);

    const toggleBtn = document.getElementById("langToggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        applyLang(currentLang === "ar" ? "en" : "ar");
      });
    }

    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetId = btn.getAttribute("data-copy-target");
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        const raw = targetEl.textContent || "";
        const clean = raw.replace(/^.*SHA-256:\s*/i, "").trim();
        if (!clean || clean === "—" || clean === "Pending") return;
        try {
          await navigator.clipboard.writeText(clean);
          showToast(I18N[currentLang].copied);
        } catch {
          showToast(clean);
        }
      });
    });

    const [mdm, starPc, starAndroid] = await Promise.all([
      fetchManifest("./updates/mdm.json", FALLBACK_MANIFESTS.mdm),
      fetchManifest("./updates/star-player-pc.json", FALLBACK_MANIFESTS.starPc),
      fetchManifest("./updates/star-studio-android.json", FALLBACK_MANIFESTS.starAndroid)
    ]);
    manifests.mdm = mdm;
    manifests.starPc = starPc;
    manifests.starAndroid = starAndroid;
    renderManifests();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
