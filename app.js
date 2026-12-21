(() => {
  "use strict";

  const I18N = {
    ar: {
      brandTitle: "د. محمد مصطفى (DMM)",
      brandSub: "مركز تحميل وتحديث البرامج الرسمي",
      navHome: "الرئيسية",
      navStar: "Star Player",
      navMdm: "Magic Download",
      copy: "نسخ",
      copied: "تم النسخ!",
      zoomHint: "اضغط للتكبير",
      openDetails: "الصور والشرح والتفاصيل",
      openStarDetails: "الصور والشرح والـ 3 إصدارات",
      directDownload: "تحميل للكمبيوتر",
      chooseEditionBtn: "اختر إصدارك وحمّل الآن",
      galleryBtn: "شاهد الصور",
      loadingLabel: "جارٍ جلب أحدث إصدار...",
      heroBadge: "بوابة التحميل الرسمية — إصدارات محدثة تلقائياً",
      heroTitle: "برامج د. محمد مصطفى (DMM)",
      heroDesc:
        "حمّل أحدث الإصدارات الرسمية من Star Player (للكمبيوتر والموبايل والشاشات) و Magic Download Manager مباشرة. كل برنامج مزوّد بصفحة شرح كاملة بالصور ونظام تحديث تلقائي مدمج.",
      heroExplore: "استعرض البرامج",
      heroHow: "كيف يعمل التحديث التلقائي؟",
      statApps: "تطبيقات DMM الرسمية",
      statAppsSub: "للكمبيوتر، الموبايل، والشاشات",
      statVerify: "فحص SHA-256",
      statVerifySub: "تحقق تلقائي من سلامة الملفات",
      statAuto: "تحديث تلقائي مدمج",
      statAutoSub: "إشعار وتثبيت بضغطة واحدة",
      appsHeading: "التطبيقات المتاحة للتحميل",
      appsSubheading: "اضغط على أي برنامج لعرض الصور الواقعية، المميزات، واختيار النسخة المناسبة لجهازك.",
      win64: "للكمبيوتر (ويندوز)",
      allPlatforms: "ويندوز وأندرويد وشاشات",
      editionsBadge: "3 إصدارات رسمية",
      recommendedBadge: "موصى به",
      autoBadge: "تحديث تلقائي مدمج",
      mdmDesc:
        "مدير تحميل فائق السرعة مكتوب بـ C++ يدعم التحميل المتعدد الأجزاء، قوائم الفيديو HLS/DASH، وتكامل إضافات المتصفحات.",
      mdmTag1: "تسريع متعدد الأجزاء",
      mdmTag2: "إضافات المتصفحات",
      mdmTag3: "التقاط الفيديو",
      starUnifiedDesc:
        "مشغل الوسائط الموحد للكمبيوتر والموبايل وشاشات Android TV والسيارة — تطبيق واحد بـ 3 إصدارات تناسب كل جهاز مع مزامنة ونسخ احتياطي موحد.",
      starTag1: "ويندوز + أندرويد + TV",
      starTag2: "فيديو وصوت وراديو",
      starTag3: "نسخ احتياطي موحد",
      downloadSetup: "تحميل للكمبيوتر (النسخة الكاملة)",
      liteSetup: "النسخة الخفيفة",
      portableZip: "نسخة محمولة (بدون تثبيت)",
      edPcTitle: "نسخة الكمبيوتر (ويندوز)",
      edPcSub: "تثبيت مباشر لويندوز 10 و 11 بمحرك libmpv وواجهة Direct2D فائقة السرعة.",
      edPcBtn: "تحميل نسخة الكمبيوتر",
      edLiteTitle: "الموبايل الحديث لايت",
      edLiteSub: "نسخة خفيفة وسريعة مخصصة لأغلب هواتف الأندرويد الحديثة مع كامل المميزات.",
      edLiteBtn: "تحميل للموبايل الحديث لايت",
      edAllTitle: "جميع الموبايلات والأجهزة",
      edAllSub: "النسخة الشاملة لجميع الهواتف والأجهزة الأقدم وشاشات Android TV والسيارة.",
      edAllBtn: "تحميل لجميع الأجهزة والشاشات",
      quickPc: "نسخة الكمبيوتر (ويندوز)",
      quickLite: "الموبايل الحديث لايت",
      quickAll: "جميع الموبايلات والشاشات",
      howHeading: "كيف يعمل التحديث التلقائي؟",
      howSubheading: "للمستخدمين: لا داعي للبحث عن نسخ جديدة أو حذف البرنامج القديم وإعادة تثبيته يدوياً.",
      step1Title: "فحص تلقائي عند التشغيل",
      step1Desc: "عند فتح أي برنامج من برامج د. محمد مصطفى (DMM)، يتحقق بهدوء في الخلفية من وجود إصدار أحدث دون أي تأثير على سرعة الفتح.",
      step2Title: "إشعار وملاحظات الإصدار",
      step2Desc: "عند توفر تحديث جديد، تظهر لك نافذة واضحة برقم النسخة الجديدة وأهم المميزات وحجم الملف.",
      step3Title: "تحميل وتثبيت آمن بضغطة",
      step3Desc: "يتم تحميل التحديث والتحقق من بصمة SHA-256 تلقائياً ثم تثبيته مع الحفاظ على كافة إعداداتك وبياناتك.",
      footerCopy: "جميع الحقوق محفوظة",

      // Shared Product Page Strings
      editionsTitle: "اختر نسختك من Star Player",
      editionsSub: "برنامج واحد بـ 3 إصدارات رسمية — حمل النسخة المناسبة لجهازك مباشرة.",
      galleryTitle: "لقطات واقعية من داخل البرنامج",
      gallerySub: "اضغط على أي صورة لعرضها بالحجم الكامل.",
      galleryMobileHead: "صور نسخة الموبايل والشاشات (Android & TV)",
      galleryPcHead: "صور نسخة الكمبيوتر (Windows PC)",
      featuresTitle: "أبرز المميزات",
      guideTitle: "شرح التثبيت والاستخدام",
      faqTitle: "الأسئلة الشائعة والمتطلبات",
      otherAppsTitle: "برامج أخرى من د. محمد مصطفى (DMM)",

      // Unified Star Player Page
      starPageTitle: "Star Player — للكمبيوتر والموبايل والشاشات | د. محمد مصطفى (DMM)",
      starHeroTitle: "Star Player",
      starHeroSub: "برنامج واحد موحد لتشغيل الفيديو والصوتيات والراديو والقنوات على الكمبيوتر، الموبايل، شاشات Android TV، والسيارة — مع 3 إصدارات تناسب جهازك وتحديث تلقائي مدمج.",
      starMobCap1: "مكتبة الفيديو والتشغيل على الموبايل بواجهة داكنة حديثة",
      starMobCap2: "استوديو الصوت والراديو ومعادل الصوت الـ 10 باند على الموبايل",
      starMobCap3: "تجربة موحدة على الموبايل وشاشات Android TV والسيارة",
      starPcCap1: "واجهة الكمبيوتر الرئيسية بمحرك libmpv وشريط التحكم",
      starPcCap2: "مكتبة الراديو والوسائط على الكمبيوتر بتصميم عصري",
      starPcCap3: "إدارة التحميلات والملفات المحفوظة للمشاهدة بدون إنترنت",
      starFeat1T: "محرك تشغيل قوي للكل",
      starFeat1D: "libmpv على الكمبيوتر و Media3 + FFmpeg على الموبايل لتشغيل كل صيغ الفيديو والصوت بسلاسة عالية.",
      starFeat2T: "3 إصدارات لجهازك",
      starFeat2D: "نسخة ويندوز كاملة، ونسخة موبايل لايت خفيفة للهواتف الحديثة، ونسخة شاملة لكل الأجهزة والشاشات.",
      starFeat3T: "استوديو صوت ومعادل",
      starFeat3D: "معادل صوت 10 باند، وضع ليلي، تشغيل في الخلفية، ووضع صورة داخل صورة PiP.",
      starFeat4T: "هاتف + تلفاز + سيارة",
      starFeat4D: "واجهة لمس مريحة للهواتف، ودعم كامل للريموت على Android TV، ووضع قيادة بأزرار كبيرة.",
      starFeat5T: "نسخ احتياطي موحد",
      starFeat5D: "انقل قوائمك وإعداداتك بسهولة بين الكمبيوتر والموبايل بملفات النسخ الاحتياطي الموحدة.",
      starFeat6T: "تحديث تلقائي آمن",
      starFeat6D: "فحص تلقائي للتحديثات وتحقق من بصمة SHA-256 وتثبيت مباشر فوق نسختك بدون فقدان بيانات.",
      starGuide1T: "1. اختر الإصدار المناسب",
      starGuide1D: "للكمبيوتر حمّل نسخة ويندوز. للهواتف الحديثة حمّل لايت، وللشاشات والأجهزة الأقدم حمّل النسخة الشاملة.",
      starGuide2T: "2. التثبيت على الكمبيوتر",
      starGuide2D: "افتح ملف التثبيت بعد التحميل — يتم التحديث فوق أي إصدار سابق مع الحفاظ على إعداداتك وقوائمك.",
      starGuide3T: "3. التثبيت على الموبايل أو الشاشة",
      starGuide3D: "افتح الملف المحمّل واضغط تثبيت، واسمح بالتثبيت من مصادر غير معروفة عند الطلب لأول مرة.",
      starGuide4T: "4. استقبال التحديثات تلقائياً",
      starGuide4D: "يظهر إشعار التحديث تلقائياً عند التشغيل، أو يدوياً من الإعدادات / قائمة Help في أي وقت.",
      shortcutsTitle: "أهم اختصارات لوحة المفاتيح (الكمبيوتر)",
      scSpace: "تشغيل / إيقاف مؤقت",
      scF: "ملء الشاشة Fullscreen",
      scM: "كتم / تشغيل الصوت",
      scN: "تبديل الوضع الليلي Night Mode",
      scF7: "فتح / إخفاء جناح Studio",
      scF9: "فتح / إخفاء قائمة التشغيل",
      scF5: "فتح الإعدادات والتفضيلات",
      scZ: "تحديد نقطة التكرار A-B Loop",
      starFaq1Q: "ما الفرق بين نسخة الموبايل لايت ونسخة جميع الموبايلات والأجهزة؟",
      starFaq1A: "النسخة اللايت أصغر حجماً ومناسبة لأغلب هواتف الأندرويد الحديثة، أما النسخة الشاملة فتعمل على جميع الهواتف والأجهزة الأقدم وشاشات Android TV والسيارة.",
      starFaq2Q: "هل نسخة الكمبيوتر والموبايل بنفس المميزات والبيانات؟",
      starFaq2A: "نعم، هما إصداران لبرنامج Star Player الموحد، ويمكنك نقل قوائم التشغيل والإعدادات والمفضلات بينهما بملف نسخ احتياطي واحد.",
      starFaq3Q: "هل التحديث التلقائي يحذف إعداداتي أو يطلب مسح التطبيق؟",
      starFaq3A: "أبداً — سواء على الويندوز أو الأندرويد يتم التحديث فوق النسخة الحالية مباشرة مع بقاء كل بياناتك وإعداداتك كما هي.",

      // MDM Page
      mdmPageTitle: "Magic Download Manager — التحميل والشرح الرسمي | د. محمد مصطفى (DMM)",
      mdmHeroTitle: "Magic Download Manager",
      mdmHeroSub: "مدير التحميل الذكي مكتوب بلغة C++20 الصافية لتسريع التحميل وتنظيم الملفات والتقاط الفيديوهات من المتصفح.",
      mdmCap1: "الواجهة الرئيسية الحديثة وإدارة المهام والفئات",
      mdmCap2: "إضافة تحميل جديدة ومراقبة السرعة والتقسيم المتعدد",
      mdmCap3: "التكامل المباشر مع المتصفحات والتقاط قوائم الفيديو",
      mdmFeat1T: "تسريع متعدد الأجزاء",
      mdmFeat1D: "يقسّم الملف لأجزاء متوازية ذكية مع تعويض تلقائي للبطء وإعادة المحاولة بدون فقدان التقدم.",
      mdmFeat2T: "التقاط فيديو HLS / DASH",
      mdmFeat2D: "يدعم تحميل البثوث وقوائم M3U8 و MPD ودمج الصوت والفيديو عبر FFmpeg و yt-dlp.",
      mdmFeat3T: "إضافات متصفح جاهزة",
      mdmFeat3D: "يتكامل مع Chrome و Edge و Brave و Opera و Firefox عبر Native Messaging بدون تعقيد.",
      mdmFeat4T: "خفيف وسريع جداً",
      mdmFeat4D: "تطبيق Win32 أصلي خالي من الـ bloat — يستهلك أقل من 15 ميجا رام فقط.",
      mdmFeat5T: "جدولة وتحميل دفعات",
      mdmFeat5D: "أنشئ طوابير تحميل مجدولة وحدّد سرعة قصوى أو أضف روابط متعددة من الحافظة بضغطة.",
      mdmFeat6T: "تحديث تلقائي آمن",
      mdmFeat6D: "يفحص التحديثات عند التشغيل ويتحقق من بصمة SHA-256 قبل تشغيل المثبت الصامت.",
      mdmGuide1T: "1. التثبيت أو التشغيل المحمول",
      mdmGuide1D: "حمّل ملف التثبيت وثبّته بضغطتين، أو استخدم النسخة المحمولة للتشغيل المباشر من أي فلاشة.",
      mdmGuide2T: "2. ربط إضافة المتصفح",
      mdmGuide2D: "أثناء التثبيت أو من قائمة الأدوات في البرنامج، فعّل الإضافة على Edge/Chrome/Firefox ليظهر زر التحميل فوق الفيديوهات.",
      mdmGuide3T: "3. التحميل وإدارة الطوابير",
      mdmGuide3D: "انسخ أي رابط ملف أو فيديو ليظهر تلقائياً، أو اضغط Add URL واختر التصنيف ومجلد الحفظ.",
      mdmGuide4T: "4. التحديث التلقائي",
      mdmGuide4D: "عند إصدار أي نسخة جديدة على GitHub سيظهر لك إشعار داخل البرنامج — اضغط Yes ليتم التحميل والتحديث فوراً.",
      mdmFaq1Q: "ما الفرق بين النسخة الكاملة والنسخة الخفيفة؟",
      mdmFaq1A: "النسخة الكاملة تحتوي على أدوات مدمجة جاهزة لتحميل فيديوهات المواقع، بينما النسخة الخفيفة صغيرة الحجم (3.8 MB) ومناسبة لتحميل الملفات المباشرة.",
      mdmFaq2Q: "ما هي متطلبات التشغيل؟",
      mdmFaq2A: "يعمل على Windows 10 و Windows 11 (64 بت) بدون الحاجة لأي برامج إضافية.",
      mdmFaq3Q: "ماذا لو ظهرت رسالة Windows SmartScreen عند التشغيل؟",
      mdmFaq3A: "لأن الملفات مستقلة بدون شهادة مدفوعة، اضغط More info ثم Run anyway — ويمكنك مطابقة بصمة SHA-256 الموجودة هنا للتأكد التام."
    },
    en: {
      brandTitle: "Dr Mohamed Moustafa (DMM)",
      brandSub: "Official Software Portal",
      navHome: "Home",
      navStar: "Star Player",
      navMdm: "Magic Download",
      copy: "Copy",
      copied: "Copied!",
      zoomHint: "Click to zoom",
      openDetails: "Screenshots & Guide",
      openStarDetails: "Photos, Guide & 3 Editions",
      directDownload: "Download for Windows",
      chooseEditionBtn: "Choose Your Edition",
      galleryBtn: "View Photos",
      loadingLabel: "Checking latest release...",
      heroBadge: "Official Release Portal — Always Up To Date",
      heroTitle: "Dr Mohamed Moustafa (DMM) Apps",
      heroDesc:
        "Download the latest official releases of Star Player (Windows PC, Phones & TVs) and Magic Download Manager. Every app includes realistic previews, guides, and built-in auto-updates.",
      heroExplore: "Explore Apps",
      heroHow: "How Auto-Update Works",
      statApps: "Official DMM Apps",
      statAppsSub: "Windows PC, Phones & TVs",
      statVerify: "SHA-256 Verified",
      statVerifySub: "Automatic integrity checks",
      statAuto: "Built-in Auto-Update",
      statAutoSub: "In-app alert & 1-click install",
      appsHeading: "Available Downloads",
      appsSubheading: "Open any app page for realistic photos, feature breakdown, and the right edition for your device.",
      win64: "Windows PC",
      allPlatforms: "Windows, Android & TV",
      editionsBadge: "3 Official Editions",
      recommendedBadge: "Recommended",
      autoBadge: "Built-in Auto-Update",
      mdmDesc:
        "Ultra-fast native C++ download manager featuring multi-connection acceleration, HLS/DASH stream capture, and browser extensions.",
      mdmTag1: "Multi-Part Speed",
      mdmTag2: "Browser Extensions",
      mdmTag3: "Stream Capture",
      starUnifiedDesc:
        "One unified media player for Windows PC, Android phones, TVs, and car units — 3 tailored editions with cross-platform backups and automatic updates.",
      starTag1: "Windows + Android + TV",
      starTag2: "Video, Audio & Radio",
      starTag3: "Unified Backup",
      downloadSetup: "Download Full Version (Windows)",
      liteSetup: "Lite Version",
      portableZip: "Portable (No Install)",
      edPcTitle: "Windows PC Edition",
      edPcSub: "Native Windows 10/11 installer powered by libmpv and Direct2D.",
      edPcBtn: "Download for Windows",
      edLiteTitle: "Modern Phones — Lite",
      edLiteSub: "Compact, fast build tailored for most modern 64-bit Android phones.",
      edLiteBtn: "Download Mobile Lite",
      edAllTitle: "All Phones & Devices",
      edAllSub: "Universal edition for all Android phones, older devices, Android TV & car units.",
      edAllBtn: "Download for All Devices",
      quickPc: "Windows PC Edition",
      quickLite: "Modern Phones — Lite",
      quickAll: "All Phones & TVs",
      howHeading: "How Built-in Auto-Update Works",
      howSubheading: "No need to hunt for new versions or manually uninstall and reinstall.",
      step1Title: "Silent Startup Check",
      step1Desc: "When you launch any Dr Mohamed Moustafa (DMM) app, it quietly checks for a newer release in the background without slowing startup.",
      step2Title: "Clear Release Notes",
      step2Desc: "When an update is available, you see the new version number, changelog, and download size.",
      step3Title: "Verified 1-Click Install",
      step3Desc: "The installer or APK downloads safely, passes SHA-256 verification, and updates while keeping your settings.",
      footerCopy: "All rights reserved",

      editionsTitle: "Choose Your Star Player Edition",
      editionsSub: "One unified app with 3 official editions — download the exact build for your device.",
      galleryTitle: "Real Photos & Interface Preview",
      gallerySub: "Click any photo to inspect it in full size.",
      galleryMobileHead: "Mobile & TV Photos (Android)",
      galleryPcHead: "Desktop Screenshots (Windows PC)",
      featuresTitle: "Key Features",
      guideTitle: "Installation & Usage Guide",
      faqTitle: "FAQ & Requirements",
      otherAppsTitle: "More Apps from Dr Mohamed Moustafa (DMM)",

      starPageTitle: "Star Player — Windows PC, Android & TV | Dr Mohamed Moustafa (DMM)",
      starHeroTitle: "Star Player",
      starHeroSub: "One unified media player for video, audio, radio, and playlists across Windows PC, Android phones, Smart TVs, and car units — 3 tailored editions with built-in auto-updates.",
      starMobCap1: "Realistic mobile video library and dark OLED Material 3 UI",
      starMobCap2: "Mobile audio studio, radio stations, and 10-band equalizer",
      starMobCap3: "Seamless experience across Android phones, TVs, and car units",
      starPcCap1: "Windows desktop player powered by native libmpv",
      starPcCap2: "Desktop radio and media library with modern dark UI",
      starPcCap3: "Offline downloads and saved media management on Windows",
      starFeat1T: "Powerful Core Engines",
      starFeat1D: "Native libmpv on Windows and Media3 + FFmpeg on Android play virtually every format smoothly.",
      starFeat2T: "3 Tailored Editions",
      starFeat2D: "Windows PC installer, compact Mobile Lite for modern phones, and universal build for all devices.",
      starFeat3T: "Audio Studio & 10-Band EQ",
      starFeat3D: "Equalizer, bass boost, Night Mode, background playback, and Picture-in-Picture.",
      starFeat4T: "Phone, TV & Car Ready",
      starFeat4D: "Touch-first phone UI, full D-Pad remote support on Android TV, and Car Cockpit mode.",
      starFeat5T: "Unified Cross-Device Backup",
      starFeat5D: "Move your playlists, favorites, and settings seamlessly between Windows PC and Android.",
      starFeat6T: "Verified Auto-Updater",
      starFeat6D: "Checks for updates automatically, verifies SHA-256 checksums, and upgrades in place.",
      starGuide1T: "1. Pick the Right Edition",
      starGuide1D: "Choose Windows PC for desktop, Mobile Lite for newer phones, or All Devices for older phones & TVs.",
      starGuide2T: "2. Install on Windows",
      starGuide2D: "Run the Windows installer. Previous versions upgrade in place without losing your settings.",
      starGuide3T: "3. Install on Phone or TV",
      starGuide3D: "Open the downloaded file and tap Install; allow 'Install unknown apps' once when prompted.",
      starGuide4T: "4. Automatic Future Updates",
      starGuide4D: "Updates appear automatically at launch, or check manually via Settings / Help menu.",
      shortcutsTitle: "Essential Keyboard Shortcuts (Windows PC)",
      scSpace: "Play / Pause",
      scF: "Toggle Fullscreen",
      scM: "Mute / Unmute",
      scN: "Toggle Night Mode",
      scF7: "Toggle Studio Wing",
      scF9: "Toggle Playlist Wing",
      scF5: "Open Preferences",
      scZ: "Set A-B Loop Points",
      starFaq1Q: "What is the difference between Mobile Lite and All Phones & Devices?",
      starFaq1A: "Mobile Lite is smaller and faster for most modern Android phones. All Phones & Devices supports every Android phone, older hardware, TVs, and car head units.",
      starFaq2Q: "Do Windows PC and Android share the same data?",
      starFaq2A: "Yes. Both are editions of Star Player and can exchange playlists, favorites, and settings via a single backup file.",
      starFaq3Q: "Do I need to uninstall before updating?",
      starFaq3A: "No. Updates install directly over your existing version on both Windows and Android while preserving all data.",

      mdmPageTitle: "Magic Download Manager — Official Download & Guide | Dr Mohamed Moustafa (DMM)",
      mdmHeroTitle: "Magic Download Manager",
      mdmHeroSub: "Native C++20 download accelerator with multi-part connections, HLS/DASH video capture, and browser integration.",
      mdmCap1: "Modern Main Window, Queue Manager & Categories",
      mdmCap2: "New Download Dialog & Multi-Segment Speed Monitor",
      mdmCap3: "Browser Extension Integration & Stream Catcher",
      mdmFeat1T: "Multi-Connection Engine",
      mdmFeat1D: "Splits downloads into smart parallel segments with tail hedging and automatic resume.",
      mdmFeat2T: "HLS / DASH Video Capture",
      mdmFeat2D: "Downloads M3U8/MPD streams and merges audio & video automatically with FFmpeg and yt-dlp.",
      mdmFeat3T: "Browser Extensions",
      mdmFeat3D: "Integrates cleanly with Chrome, Edge, Brave, Opera, and Firefox via native messaging.",
      mdmFeat4T: "Ultra-Lightweight C++20",
      mdmFeat4D: "Native Win32 executable with zero runtime bloat — uses under 15 MB RAM idle.",
      mdmFeat5T: "Scheduler & Batch Queues",
      mdmFeat5D: "Schedule start/stop queues, apply speed limits, or grab multiple links from clipboard.",
      mdmFeat6T: "Verified Auto-Updater",
      mdmFeat6D: "Checks updates at startup, verifies SHA-256, and launches a silent upgrade automatically.",
      mdmGuide1T: "1. Install or Run Portable",
      mdmGuide1D: "Run the Windows installer for full system integration, or extract the Portable version to run anywhere.",
      mdmGuide2T: "2. Enable Browser Extension",
      mdmGuide2D: "Enable the companion extension in Edge/Chrome/Firefox to capture download links and web videos.",
      mdmGuide3T: "3. Manage Downloads & Queues",
      mdmGuide3D: "Copy a link or click Add URL to choose category, speed limit, and destination folder.",
      mdmGuide4T: "4. Automatic Updates",
      mdmGuide4D: "When a new version ships on GitHub, click Yes on the update prompt to upgrade in place.",
      mdmFaq1Q: "What is the difference between Full and Lite versions?",
      mdmFaq1A: "The Full version bundles built-in video site tools, while Lite (3.8 MB) is ideal for direct file downloads.",
      mdmFaq2Q: "What are the system requirements?",
      mdmFaq2A: "Windows 10 or Windows 11 (64-bit). Zero extra runtime frameworks required.",
      mdmFaq3Q: "Why does Windows SmartScreen appear on first run?",
      mdmFaq3A: "Independent unsigned binaries trigger SmartScreen initially. Click More info -> Run anyway and verify the SHA-256 shown above."
    }
  };

  // Offline/file:// fallback only — never rendered before live fetch resolves or fails.
  const FALLBACK_MANIFESTS = {
    mdm: {
      version: "10.2.0",
      release_date: "2026-12-18",
      url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Setup.exe",
      lite_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Lite-Setup.exe",
      portable_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Portable.zip",
      sha256: "98af37283b508c5a6c1a1aab351f2edd4399d5358b355860c6541d60a3e5c3c9",
      size_mb: 68.7,
      notes_ar: "أحدث إصدار من Magic Download Manager مع نظام التحديث التلقائي المدمج وتكامل المتصفحات.",
      notes_en: "Latest official Magic Download Manager release with built-in automatic updates and browser integration."
    },
    starPc: {
      version: "7.2",
      release_date: "2026-12-21",
      download_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.2/STAR_Player_v7.2_Setup.exe",
      sha256: "a66e3b42a23fe21e282244ca9443a4bcfc93936e6a3994a26d5d999fa49acd5c",
      size_mb: 63.2,
      notes_ar: "تحديث Star Player 7.2 للكمبيوتر: توحيد المزامنة وتقارير المحتوى الجديد، التتبع المستمر (جديد/تمت المراجعة)، قسم المضاف حديثاً مع فلترة ديناميكية لكل الأنواع (قنوات، أفلام، مسلسلات، حلقات، راديو) وإصلاح ثبات قوائم الفلاتر وتنسيق زر الترتيب، التصدير الانتقائي لحسابات Xtream، ترتيب القوائم وتواريخ الانتهاء، وتوحيد نجمة المفضلة أعلى اليسار.",
      notes_en: "Star Player 7.2 for Windows PC: unified IPTV sync & reports, persistent NEW/REVIEWED tracking, Recently Added with dynamic type filtering (Channels, Movies, Series, Episodes, Radio), fixed filter dropdowns & responsive sort button, selective Xtream TXT export, playlist sorting & expiry management, and unified top-left Favorite star."
    },
    starAndroid: {
      version: "7.2",
      release_date: "2026-12-21",
      apk_arm64_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.2/STAR_Player_v7.2_arm64.apk",
      sha256_arm64: "290e82b9230daaae7f065d0b6d93c91a4229fbe932d1395d0ab027e22fa08541",
      size_arm64_mb: 67.1,
      apk_universal_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.2/STAR_Player_v7.2_Universal.apk",
      sha256_universal: "4eace809097891ec8b4da5a9ae9523363369c90923457dccc39b083c8806d2d5",
      size_universal_mb: 176.2,
      notes_ar: "تحديث Star Player 7.2 للأندرويد والشاشات: توحيد المزامنة وتقارير المحتوى الجديد، التتبع المستمر (جديد/تمت المراجعة)، قسم المضاف حديثاً، التصدير الانتقائي لحسابات Xtream، ترتيب القوائم وتواريخ الانتهاء، إعادة وضع العرض إلى Fit تلقائياً عند تغيير الاتجاه بدون انقطاع، نقل زر الثلاث نقاط في الراديو بجانب الاسم، وتوحيد نجمة المفضلة أعلى اليسار.",
      notes_en: "Star Player 7.2 for Android & TV: unified IPTV sync & new-content reports, persistent NEW/REVIEWED tracking, Recently Added section, selective Xtream TXT export, playlist sorting & expiry management, seamless Fit reset on orientation change, Radio menu moved next to station name, and unified top-left Favorite star."
    }
  };

  let currentLang = localStorage.getItem("dmm_lang") === "en" ? "en" : "ar";
  let manifestsLoaded = false;
  const manifests = {
    mdm: null,
    starPc: null,
    starAndroid: null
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
    return Number.isFinite(n) && n > 0 ? `${n.toFixed(1)} MB` : "—";
  }

  function cleanVer(v) {
    return String(v || "").trim().replace(/^v/i, "");
  }

  function normalizeVer(v) {
    const parts = cleanVer(v).split(".").filter(Boolean);
    while (parts.length > 2 && parts[parts.length - 1] === "0") {
      parts.pop();
    }
    return parts.join(".");
  }

  function formatUnifiedStarVersion(pcVer, androidVer, lang) {
    const p = cleanVer(pcVer);
    const a = cleanVer(androidVer);
    if (p && a) {
      if (normalizeVer(p) === normalizeVer(a)) {
        return `v${p.length <= a.length ? p : a}`;
      }
      return lang === "ar" ? `كمبيوتر v${p} · موبايل v${a}` : `PC v${p} · Mobile v${a}`;
    }
    if (p) return `v${p}`;
    if (a) return `v${a}`;
    return "—";
  }

  function formatSingleVer(v) {
    const c = cleanVer(v);
    return c ? `v${c}` : "—";
  }

  function renderManifests() {
    if (!manifestsLoaded) {
      const loading = I18N[currentLang].loadingLabel || "—";
      ["mdm-version", "star-pc-version", "star-android-version", "star-android-version-all", "star-unified-version"].forEach((id) => setText(id, "—"));
      ["mdm-date", "star-pc-date", "star-android-date", "star-android-date-all"].forEach((id) => setText(id, "—"));
      ["mdm-size", "star-pc-size", "star-android-size-lite", "star-android-size-all", "star-android-size"].forEach((id) => setText(id, "—"));
      ["mdm-notes", "star-pc-notes", "star-android-notes", "star-android-notes-all"].forEach((id) => setText(id, loading));
      return;
    }

    const m = manifests.mdm || FALLBACK_MANIFESTS.mdm;
    setText("mdm-version", formatSingleVer(m.version));
    setText("mdm-date", m.release_date || "—");
    setText("mdm-size", formatSize(m.size_mb));
    setText("mdm-notes", currentLang === "ar" ? (m.notes_ar || m.notes_en || "") : (m.notes_en || m.notes_ar || ""));
    setText("mdm-hash", `SHA-256: ${m.sha256 || "—"}`);
    setHref("mdm-primary-btn", m.url || m.download_url);
    setHref("mdm-lite-btn", m.lite_url);
    setHref("mdm-portable-btn", m.portable_url);

    const p = manifests.starPc || FALLBACK_MANIFESTS.starPc;
    const a = manifests.starAndroid || FALLBACK_MANIFESTS.starAndroid;

    setText("star-unified-version", formatUnifiedStarVersion(p.version, a.version, currentLang));

    setText("star-pc-version", formatSingleVer(p.version));
    setText("star-pc-date", p.release_date || "—");
    setText("star-pc-size", formatSize(p.size_mb));
    setText("star-pc-notes", currentLang === "ar" ? (p.notes_ar || p.notes_en || "") : (p.notes_en || p.notes_ar || ""));
    setText("star-pc-hash", `SHA-256: ${p.sha256 || "—"}`);
    setHref("star-pc-primary-btn", p.download_url || p.url);

    setText("star-android-version", formatSingleVer(a.version));
    setText("star-android-version-all", formatSingleVer(a.version));
    setText("star-android-date", a.release_date || "—");
    setText("star-android-date-all", a.release_date || "—");
    setText("star-android-size-lite", formatSize(a.size_arm64_mb));
    setText("star-android-size-all", formatSize(a.size_universal_mb));
    setText("star-android-size", formatSize(a.size_arm64_mb || a.size_universal_mb));
    setText("star-android-notes", currentLang === "ar" ? (a.notes_ar || a.notes_en || "") : (a.notes_en || a.notes_ar || ""));
    setText("star-android-notes-all", currentLang === "ar" ? (a.notes_ar || a.notes_en || "") : (a.notes_en || a.notes_ar || ""));
    const labelLite = currentLang === "ar" ? "لايت SHA-256:" : "Lite SHA-256:";
    const labelAll = currentLang === "ar" ? "شاملة SHA-256:" : "All Devices SHA-256:";
    setText("star-android-hash-arm64", `${labelLite} ${a.sha256_arm64 || "—"}`);
    setText("star-android-hash-uni", `${labelAll} ${a.sha256_universal || "—"}`);
    setHref("star-android-arm64-btn", a.apk_arm64_url);
    setHref("star-android-uni-btn", a.apk_universal_url);
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    localStorage.setItem("dmm_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    const dict = I18N[currentLang];
    const titleKey = document.body.getAttribute("data-title-i18n");
    if (titleKey && dict[titleKey]) {
      document.title = titleKey === "brandTitle"
        ? `${dict.brandTitle} — ${currentLang === "ar" ? "مركز البرامج الرسمي" : "Official Software Portal"}`
        : dict[titleKey];
    } else {
      document.title = `${dict.brandTitle} — ${currentLang === "ar" ? "مركز البرامج الرسمي" : "Official Software Portal"}`;
    }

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

  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    if (triggers.length === 0) return;

    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Close">&times;</button>
      <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous">&#8249;</button>
      <div class="lightbox-dialog">
        <img class="lightbox-img" src="" alt="" />
        <p class="lightbox-caption"></p>
      </div>
      <button class="lightbox-nav lightbox-next" type="button" aria-label="Next">&#8250;</button>
    `;
    document.body.appendChild(lb);

    const imgEl = lb.querySelector(".lightbox-img");
    const capEl = lb.querySelector(".lightbox-caption");
    const closeBtn = lb.querySelector(".lightbox-close");
    const prevBtn = lb.querySelector(".lightbox-prev");
    const nextBtn = lb.querySelector(".lightbox-next");
    let idx = 0;

    function showAt(i) {
      idx = (i + triggers.length) % triggers.length;
      const el = triggers[idx];
      imgEl.src = el.getAttribute("data-lightbox-src") || "";
      const capKey = el.getAttribute("data-lightbox-cap-i18n");
      const capText = (capKey && I18N[currentLang][capKey]) || el.getAttribute("data-lightbox-cap") || "";
      capEl.textContent = capText;
      imgEl.alt = capText;
      lb.classList.add("is-open");
    }

    function closeLb() {
      lb.classList.remove("is-open");
    }

    triggers.forEach((el, i) => {
      el.addEventListener("click", (ev) => {
        ev.preventDefault();
        showAt(i);
      });
    });

    closeBtn.addEventListener("click", closeLb);
    prevBtn.addEventListener("click", () => showAt(idx - 1));
    nextBtn.addEventListener("click", () => showAt(idx + 1));
    lb.addEventListener("click", (ev) => {
      if (ev.target === lb) closeLb();
    });
    document.addEventListener("keydown", (ev) => {
      if (!lb.classList.contains("is-open")) return;
      if (ev.key === "Escape") closeLb();
      else if (ev.key === "ArrowLeft") showAt(idx - 1);
      else if (ev.key === "ArrowRight") showAt(idx + 1);
    });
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
    initLightbox();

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
    manifestsLoaded = true;
    renderManifests();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
