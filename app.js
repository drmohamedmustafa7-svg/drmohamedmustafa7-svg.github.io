(() => {
  "use strict";

  const I18N = {
    ar: {
      brandTitle: "Dr Mohamed Moustafa (DMM)",
      brandSub: "مركز تحميل وتحديث البرامج الرسمي",
      navHome: "الرئيسية",
      navMdm: "Magic Download",
      navStarPc: "STAR Player",
      navStarAndroid: "STAR Studio",
      copy: "نسخ",
      copied: "تم النسخ!",
      zoomHint: "اضغط للتكبير",
      openDetails: "الصور والشرح والتفاصيل",
      directDownload: "تحميل للكمبيوتر",
      heroBadge: "بوابة التحميل الرسمية — إصدارات محدثة تلقائياً",
      heroTitle: "برامج Dr Mohamed Moustafa (DMM)",
      heroDesc:
        "حمّل أحدث الإصدارات الرسمية من Magic Download Manager و STAR Player و STAR Studio مباشرة. كل برنامج له صفحة شرح كاملة بالصور، ومزوّد بنظام تحديث تلقائي يوصلك آخر نسخة فوراً.",
      heroExplore: "استعرض البرامج",
      heroHow: "كيف يعمل التحديث التلقائي؟",
      statApps: "3 تطبيقات رسمية",
      statAppsSub: "للكمبيوتر والهواتف والشاشات",
      statVerify: "فحص SHA-256",
      statVerifySub: "تحقق تلقائي من سلامة الملفات",
      statAuto: "تحديث تلقائي مدمج",
      statAutoSub: "إشعار وتثبيت بضغطة واحدة",
      appsHeading: "التطبيقات المتاحة للتحميل",
      appsSubheading: "اضغط على أي برنامج لعرض الصور، المميزات، وطريقة الاستخدام خطوة بخطوة.",
      win64: "للكمبيوتر (ويندوز)",
      androidTv: "أندرويد وشاشات",
      pureBadge: "Pure Edition",
      autoBadge: "تحديث تلقائي مدمج",
      mdmDesc:
        "مدير تحميل فائق السرعة مكتوب بـ C++ يدعم التحميل المتعدد الأجزاء، قوائم الفيديو HLS/DASH، وتكامل إضافات المتصفحات.",
      mdmTag1: "تسريع متعدد الأجزاء",
      mdmTag2: "إضافات المتصفحات",
      mdmTag3: "التقاط الفيديو",
      starPcDesc:
        "مشغل وسائط احترافي للكمبيوتر بواجهة Direct2D فائقة السلاسة ومحرك libmpv لتشغيل كل الصيغ والراديو والقنوات بدقة عالية.",
      starPcTag1: "محرك libmpv",
      starPcTag2: "معادل صوت 10 باند",
      starPcTag3: "Video Doctor",
      starAndroidDesc:
        "مشغل الوسائط الشامل للهواتف وشاشات Android TV وواجهة السيارة مع Media3 + FFmpeg ونظام التحديث المباشر من داخل التطبيق.",
      starAndTag1: "هاتف + TV + سيارة",
      starAndTag2: "تحميل من 1000+ موقع",
      starAndTag3: "نسخ احتياطي موحد",
      downloadSetup: "تحميل للكمبيوتر (النسخة الكاملة)",
      liteSetup: "النسخة الخفيفة",
      portableZip: "نسخة محمولة (بدون تثبيت)",
      downloadSetupWin: "تحميل للكمبيوتر",
      downloadArm64: "تحميل للهواتف الحديثة (موصى به)",
      downloadUniversal: "تحميل لجميع الهواتف والشاشات",
      howHeading: "كيف يعمل التحديث التلقائي؟",
      howSubheading: "للمستخدمين: لا داعي للبحث عن نسخ جديدة أو حذف البرنامج القديم وإعادة تثبيته يدوياً.",
      step1Title: "فحص تلقائي عند التشغيل",
      step1Desc: "عند فتح أي برنامج من برامج Dr Mohamed Moustafa (DMM)، يتحقق بهدوء في الخلفية من وجود إصدار أحدث دون أي تأثير على سرعة الفتح.",
      step2Title: "إشعار وملاحظات الإصدار",
      step2Desc: "عند توفر تحديث جديد، تظهر لك نافذة واضحة برقم النسخة الجديدة وأهم المميزات وحجم الملف.",
      step3Title: "تحميل وتثبيت آمن بضغطة",
      step3Desc: "يتم تحميل التحديث والتحقق من بصمة SHA-256 تلقائياً ثم تثبيته مع الحفاظ على كافة إعداداتك وبياناتك.",
      footerCopy: "جميع الحقوق محفوظة",

      // Shared Product Page Strings
      galleryTitle: "لقطات من داخل البرنامج",
      gallerySub: "اضغط على أي صورة لعرضها بالحجم الكامل.",
      featuresTitle: "أبرز المميزات",
      guideTitle: "شرح الاستخدام خطوة بخطوة",
      faqTitle: "الأسئلة الشائعة والمتطلبات",
      otherAppsTitle: "برامج أخرى من Dr Mohamed Moustafa (DMM)",

      // MDM Page
      mdmPageTitle: "Magic Download Manager 10.2 — التحميل والشرح الرسمي | Dr Mohamed Moustafa (DMM)",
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
      mdmFaq3A: "لأن الملفات مستقلة بدون شهادة مدفوعة، اضغط More info ثم Run anyway — ويمكنك مطابقة بصمة SHA-256 الموجودة هنا للتأكد التام.",

      // STAR Player PC Page
      starPcPageTitle: "STAR Player 4.0 Pure — مشغل الوسائط للكمبيوتر | Dr Mohamed Moustafa (DMM)",
      starPcHeroTitle: "STAR Player 4.0 Pure",
      starPcHeroSub: "مشغل وسائط فائق السرعة بواجهة Direct2D عصرية ومحرك libmpv الأصلي لتشغيل الأفلام والصوتيات والراديو بسلاسة تامة.",
      starPcCap1: "واجهة التشغيل الرئيسية مع الثيم الداكن وشريط التحكم",
      starPcCap2: "جناح Studio Wing لإدارة قوائم التشغيل والوسائط والراديو",
      starPcCap3: "النوافذ الحوارية المصممة بـ Direct2D ومعادل الصوت",
      starPcFeat1T: "محرك libmpv قوي",
      starPcFeat1D: "يشغّل كافة صيغ الفيديو والصوت حتى 4K HDR مع تسريع العتاد HW Accel بدون أي كودك خارجي.",
      starPcFeat2T: "نسخة Pure النظيفة",
      starPcFeat2D: "مصممة للتشغيل الشخصي والمحلي والراديو ومحطات M3U8 الافتراضية بخفة وخصوصية كاملة.",
      starPcFeat3T: "معادل صوت ومؤثرات",
      starPcFeat3D: "معادل صوت احترافي 10 باند، وضع ليلي Night Mode، ورفع صوت آمن حتى 200%.",
      starPcFeat4T: "أداة Video Doctor",
      starPcFeat4D: "يفحص ملفات الفيديو التالفة أو المتقطعة ويصلحها بأمان في خطوة واحدة.",
      starPcFeat5T: "تحكم كامل ووضع PiP",
      starPcFeat5D: "صورة داخل صورة PiP، وضع مصغّر للصوتيات، لقطات شاشة فورية، وتحميل من الروابط.",
      starPcFeat6T: "تحديث تلقائي بضغطة",
      starPcFeat6D: "ينبّهك عند توفر نسخة جديدة ويحمّل المثبت ويتحقق من SHA-256 ثم يحدّث نفسه تلقائياً.",
      starPcGuide1T: "1. التثبيت السلس",
      starPcGuide1D: "افتح ملف التثبيت بعد التحميل — إذا كنت تستخدم إصداراً سابقاً 3.x فسيتم الترقية في نفس المسار مع الحفاظ على إعداداتك.",
      starPcGuide2T: "2. فتح الملفات والمجلدات",
      starPcGuide2D: "اسحب أي فيديو أو مجلد لداخل النافذة، أو استخدم قائمة File لفتح ملفات أو روابط بث مباشر.",
      starPcGuide3T: "3. ضبط الصوت والصورة",
      starPcGuide3D: "اضغط N لتفعيل الوضع الليلي أو افتح المعادل والترجمة والتأثيرات من القوائم العلوية.",
      starPcGuide4T: "4. التحقق من التحديثات",
      starPcGuide4D: "البرنامج يفحص التحديثات تلقائياً عند التشغيل، ويمكنك أيضاً فتح Help -> Check for Updates في أي وقت.",
      shortcutsTitle: "أهم اختصارات لوحة المفاتيح",
      scSpace: "تشغيل / إيقاف مؤقت",
      scF: "ملء الشاشة Fullscreen",
      scM: "كتم / تشغيل الصوت",
      scN: "تبديل الوضع الليلي Night Mode",
      scF7: "فتح / إخفاء جناح Studio",
      scF9: "فتح / إخفاء قائمة التشغيل",
      scF5: "فتح الإعدادات والتفضيلات",
      scZ: "تحديد نقطة التكرار A-B Loop",
      starPcFaq1Q: "ما هو إصدار Pure Edition؟",
      starPcFaq1A: "النسخة النقية تحتوي على مشغل الوسائط الكامل ومحطات الراديو الأساسية وقوائمك المحلية بدون أي سيرفرات مدمجة.",
      starPcFaq2Q: "هل التحديث التلقائي يحذف إعداداتي وقوائمي؟",
      starPcFaq2A: "لا، يتم التحديث في نفس المجلد وتبقى كافة الإعدادات وقوائم التشغيل كما هي.",

      // STAR Studio Android Page
      starAndPageTitle: "STAR Studio 7.0 Pure — للأندرويد والـ TV والسيارة | Dr Mohamed Moustafa (DMM)",
      starAndHeroTitle: "STAR Studio 7.0 Pure",
      starAndHeroSub: "استوديو الوسائط الشامل لأجهزة الأندرويد وشاشات التلفاز Android TV وواجهة السيارة مع التحديث التلقائي من داخل التطبيق.",
      starAndCap1: "واجهة الهاتف والتابلت مع مشغل الفيديو ومحلل الصوت",
      starAndCap2: "واجهة شاشات Android TV الزجاجية بتصفح مريح بالريموت",
      starAndCap3: "وضع السيارة Car Cockpit وإشعار التحديث التلقائي",
      starAndFeat1T: "Media3 + FFmpeg مدمج",
      starAndFeat1D: "تشغيل كل صيغ الفيديو والصوت وملفات MKV و FLAC و HLS و DASH بدون الحاجة لبرامج إضافية.",
      starAndFeat2T: "3 أوضاع في تطبيق واحد",
      starAndFeat2D: "واجهة مخصصة للهاتف والتابلت، دعم كامل للريموت على Android TV، ووضع سيارة آمن بأزرار كبيرة.",
      starAndFeat3T: "استوديو الصوت والمعادل",
      starAndFeat3D: "معادل صوتي متقدم، Bass Boost، Crossfade بين المقاطع، وتشغيل في الخلفية والـ PiP.",
      starAndFeat4T: "محمّل ذكي مدمج",
      starAndFeat4D: "يدعم تحميل الفيديو والصوت من أكثر من 1000 موقع ومشاركتها مباشرة من المتصفح أو تطبيقات التواصل.",
      starAndFeat5T: "نسخ احتياطي موحد",
      starAndFeat5D: "صدّر واستورد إعداداتك وقوائمك بملفات .star.gz المتوافقة مع STAR Player 4.0 على الكمبيوتر.",
      starAndFeat6T: "تحديث مباشر داخل التطبيق",
      starAndFeat6D: "يختار تلقائياً النسخة الأنسب لجهازك، يتحقق من أمان الملف، ويفتح شاشة التثبيت فوراً.",
      starAndGuide1T: "1. اختر النسخة المناسبة لجهازك",
      starAndGuide1D: "لأغلب الهواتف الحديثة حمّل نسخة الهواتف الحديثة (67 MB). للشاشات أو الأجهزة الأقدم حمّل نسخة جميع الهواتف والشاشات.",
      starAndGuide2T: "2. التثبيت لأول مرة",
      starAndGuide2D: "افتح ملف التطبيق بعد التحميل واضغط تثبيت، واسمح للمتصفح أو مدير الملفات بالتثبيت من مصادر غير معروفة.",
      starAndGuide3T: "3. منح صلاحية الملفات",
      starAndGuide3D: "عند الفتح الأول وافق على صلاحية الوسائط ليظهر كل فيديوهاتك وصوتياتك مرتبة حسب المجلدات تلقائياً.",
      starAndGuide4T: "4. استقبال التحديثات المستقبلية",
      starAndGuide4D: "عند توفر تحديث جديد ستظهر نافذة التحديث تلقائياً — أو من الإعدادات -> حول التطبيق -> التحقق من تحديثات التطبيق.",
      starAndFaq1Q: "أختار نسخة الهواتف الحديثة ولا جميع الهواتف والشاشات؟",
      starAndFaq1A: "أكثر من 95% من هواتف أندرويد الحديثة تعمل بالنسخة الأولى وحجمها أصغر (67 MB). إذا كانت شاشتك أو جهازك أقدم أو لم يثبت، حمّل نسخة جميع الهواتف والشاشات.",
      starAndFaq2Q: "هل أحتاج مسح التطبيق عند نزول تحديث جديد؟",
      starAndFaq2A: "أبداً! كل الإصدارات موقّعة بنفس المفتاح وتثبت التحديث فوق النسخة الحالية مباشرة مع الحفاظ على كل بياناتك."
    },
    en: {
      brandTitle: "Dr Mohamed Moustafa (DMM)",
      brandSub: "Official Software Portal",
      navHome: "Home",
      navMdm: "Magic Download",
      navStarPc: "STAR Player",
      navStarAndroid: "STAR Studio",
      copy: "Copy",
      copied: "Copied!",
      zoomHint: "Click to zoom",
      openDetails: "Screenshots & Guide",
      directDownload: "Download for Windows",
      heroBadge: "Official Release Portal — Always Up To Date",
      heroTitle: "Dr Mohamed Moustafa (DMM) Apps",
      heroDesc:
        "Download the latest official releases of Magic Download Manager, STAR Player, and STAR Studio. Each app has its own dedicated page with screenshots, guides, and built-in automatic updates.",
      heroExplore: "Explore Apps",
      heroHow: "How Auto-Update Works",
      statApps: "3 Official Apps",
      statAppsSub: "Windows PC, Phones & TVs",
      statVerify: "SHA-256 Verified",
      statVerifySub: "Automatic integrity checks",
      statAuto: "Built-in Auto-Update",
      statAutoSub: "In-app alert & 1-click install",
      appsHeading: "Available Downloads",
      appsSubheading: "Open any app page for screenshots, feature breakdown, and step-by-step usage guide.",
      win64: "Windows PC",
      androidTv: "Android & TV",
      pureBadge: "Pure Edition",
      autoBadge: "Built-in Auto-Update",
      mdmDesc:
        "Ultra-fast native C++ download manager featuring multi-connection acceleration, HLS/DASH stream capture, and browser extensions.",
      mdmTag1: "Multi-Part Speed",
      mdmTag2: "Browser Extensions",
      mdmTag3: "Stream Capture",
      starPcDesc:
        "High-performance Windows media player powered by Direct2D and libmpv for local media, radio, and playlists.",
      starPcTag1: "libmpv Engine",
      starPcTag2: "10-Band EQ",
      starPcTag3: "Video Doctor",
      starAndroidDesc:
        "All-in-one Android phone, TV & car media studio with Media3 + FFmpeg and seamless in-app automatic updates.",
      starAndTag1: "Phone + TV + Car",
      starAndTag2: "1000+ Site Downloader",
      starAndTag3: "Unified Backup",
      downloadSetup: "Download Full Version (Windows)",
      liteSetup: "Lite Version",
      portableZip: "Portable (No Install)",
      downloadSetupWin: "Download for Windows",
      downloadArm64: "Download for Modern Phones (Recommended)",
      downloadUniversal: "Download for All Phones & TVs",
      howHeading: "How Built-in Auto-Update Works",
      howSubheading: "No need to hunt for new versions or manually uninstall and reinstall.",
      step1Title: "Silent Startup Check",
      step1Desc: "When you launch any Dr Mohamed Moustafa (DMM) app, it quietly checks for a newer release in the background without slowing startup.",
      step2Title: "Clear Release Notes",
      step2Desc: "When an update is available, you see the new version number, changelog, and download size.",
      step3Title: "Verified 1-Click Install",
      step3Desc: "The installer or APK downloads safely, passes SHA-256 verification, and updates while keeping your settings.",
      footerCopy: "All rights reserved",

      galleryTitle: "Screenshots & Interface Preview",
      gallerySub: "Click any screenshot to inspect it in full size.",
      featuresTitle: "Key Features",
      guideTitle: "Step-by-Step Usage Guide",
      faqTitle: "FAQ & Requirements",
      otherAppsTitle: "More Apps from Dr Mohamed Moustafa (DMM)",

      // MDM Page
      mdmPageTitle: "Magic Download Manager 10.2 — Official Download & Guide | Dr Mohamed Moustafa (DMM)",
      mdmHeroTitle: "Magic Download Manager",
      mdmHeroSub: "Pure native C++20 download accelerator with multi-part connections, HLS/DASH video capture, and browser integration.",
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
      mdmFaq3A: "Independent unsigned binaries trigger SmartScreen initially. Click More info -> Run anyway and verify the SHA-256 shown above.",

      // STAR Player PC Page
      starPcPageTitle: "STAR Player 4.0 Pure — Windows Media Studio | Dr Mohamed Moustafa (DMM)",
      starPcHeroTitle: "STAR Player 4.0 Pure",
      starPcHeroSub: "Hardware-accelerated Windows media studio built with Direct2D and native libmpv for local media, radio, and playlists.",
      starPcCap1: "Main Direct2D Player Window & Dark Obsidian UI",
      starPcCap2: "Studio Wing Sidebar for Playlists, Media & Radio",
      starPcCap3: "Direct2D Dialogs, Equalizer & Preferences",
      starPcFeat1T: "Native libmpv Core",
      starPcFeat1D: "Plays virtually every video & audio format up to 4K HDR with smooth hardware decoding.",
      starPcFeat2T: "Clean Pure Edition",
      starPcFeat2D: "Focused on local libraries, radio stations, and personal playlists with zero bloat.",
      starPcFeat3T: "10-Band EQ & Night Mode",
      starPcFeat3D: "Real-time audio equalizer, audio spectrum visualizer, Night Mode, and 200% safe boost.",
      starPcFeat4T: "Built-in Video Doctor",
      starPcFeat4D: "Automatically detects corrupted media files and offers safe 1-click container repair.",
      starPcFeat5T: "PiP, Mini Audio & yt-dlp",
      starPcFeat5D: "Picture-in-Picture window, compact audio mode, screenshots, and direct URL playback.",
      starPcFeat6T: "1-Click Auto-Updater",
      starPcFeat6D: "Checks for updates at launch, verifies SHA-256 via Windows CNG, and runs a silent upgrade.",
      starPcGuide1T: "1. Seamless Installation",
      starPcGuide1D: "Open the Windows installer after downloading. Existing 3.x installations upgrade cleanly in place.",
      starPcGuide2T: "2. Open Media or Folders",
      starPcGuide2D: "Drag and drop files or folders into the window, or use File menu to open URLs and playlists.",
      starPcGuide3T: "3. Customize Audio & Video",
      starPcGuide3D: "Press N for Night Mode, or open the 10-band Equalizer and subtitle controls from the top bar.",
      starPcGuide4T: "4. Stay Updated Automatically",
      starPcGuide4D: "Updates are checked automatically on launch, or manually via Help -> Check for Updates.",
      shortcutsTitle: "Essential Keyboard Shortcuts",
      scSpace: "Play / Pause",
      scF: "Toggle Fullscreen",
      scM: "Mute / Unmute",
      scN: "Toggle Night Mode",
      scF7: "Toggle Studio Wing",
      scF9: "Toggle Playlist Wing",
      scF5: "Open Preferences",
      scZ: "Set A-B Loop Points",
      starPcFaq1Q: "What is Pure Edition?",
      starPcFaq1A: "Pure Edition ships the full media player, basic radio catalog, and local playlist support with zero bundled external servers.",
      starPcFaq2Q: "Will auto-updating overwrite my settings?",
      starPcFaq2A: "No. Settings, themes, and playlists in AppData are completely preserved across upgrades.",

      // STAR Studio Android Page
      starAndPageTitle: "STAR Studio 7.0 Pure — Android Phone, TV & Car | Dr Mohamed Moustafa (DMM)",
      starAndHeroTitle: "STAR Studio 7.0 Pure",
      starAndHeroSub: "All-in-one Android media studio for phones, tablets, Android TV, and car head units with built-in in-app updates.",
      starAndCap1: "Mobile & Tablet Cinema Player with Audio Visualizer",
      starAndCap2: "Android TV Glassmorphic Interface with D-Pad Navigation",
      starAndCap3: "Car Cockpit Dashboard & Seamless In-App Auto-Updater",
      starAndFeat1T: "Media3 + FFmpeg Core",
      starAndFeat1D: "Plays MKV, MP4, FLAC, ALAC, HLS, and DASH streams smoothly with software & hardware decoders.",
      starAndFeat2T: "Phone, TV & Car Modes",
      starAndFeat2D: "Adaptive UI for touchscreens, full remote D-Pad support on Android TV, and Car Cockpit mode.",
      starAndFeat3T: "Audio Studio & Equalizer",
      starAndFeat3D: "Built-in equalizer, bass boost, crossfade, background MediaSession, and Picture-in-Picture.",
      starAndFeat4T: "1000+ Site Downloader",
      starAndFeat4D: "Share any video link to STAR Studio to download video or extract MP3/M4A audio offline.",
      starAndFeat5T: "Cross-Platform Backup",
      starAndFeat5D: "Export and import .star.gz backups compatible with STAR Player 4.0 on Windows PC.",
      starAndFeat6T: "In-App Auto-Updater",
      starAndFeat6D: "Automatically selects the right build for your device, verifies SHA-256, and launches the installer.",
      starAndGuide1T: "1. Pick the Right Download",
      starAndGuide1D: "Most modern phones use the Modern Phones build (67 MB). For TVs or older devices, choose All Phones & TVs.",
      starAndGuide2T: "2. First-Time Install",
      starAndGuide2D: "Tap the downloaded file and allow 'Install unknown apps' when prompted by Android.",
      starAndGuide3T: "3. Grant Media Access",
      starAndGuide3D: "Approve media permissions on launch so STAR Studio indexes your local videos and music cleanly.",
      starAndGuide4T: "4. Effortless Future Updates",
      starAndGuide4D: "When a new version releases, tap Update Now on the popup—or check anytime in Settings -> About.",
      starAndFaq1Q: "Should I pick Modern Phones or All Phones & TVs?",
      starAndFaq1A: "Choose Modern Phones for almost all newer Android phones (smaller download). Use All Phones & TVs for TVs or older devices.",
      starAndFaq2Q: "Do I need to uninstall before updating?",
      starAndFaq2A: "No. All releases share the same signing key and upgrade directly in place without losing settings or libraries."
    }
  };

  const FALLBACK_MANIFESTS = {
    mdm: {
      version: "10.2.0",
      release_date: "2026-12-18",
      url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Setup.exe",
      lite_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Lite-Setup.exe",
      portable_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/mdm-v10.2.0/MagicDownloadManager-v10.2-Cpp-Portable.zip",
      sha256: "98af37283b508c5a6c1a1aab351f2edd4399d5358b355860c6541d60a3e5c3c9",
      size_mb: 68.7,
      notes_ar: "الإصدار الرسمي 10.2 مع نظام التحديث التلقائي المدمج وتكامل المتصفحات.",
      notes_en: "Official v10.2 release with built-in automatic updates and browser integration."
    },
    starPc: {
      version: "4.0.0",
      release_date: "2026-12-18",
      download_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v4.0/STAR_Player_4.0_Pure_Setup.exe",
      sha256: "a5c2f6c1b662ec687ae1c17fb2ab6cb0fc477a5e82261d93fa9a2f59441f24c4",
      size_mb: 63.1,
      notes_ar: "الإصدار النقي 4.0 للكمبيوتر مع محرك libmpv ونظام التحديث التلقائي.",
      notes_en: "STAR Player 4.0 Pure for Windows with libmpv engine and built-in auto-updater."
    },
    starAndroid: {
      version: "7.0",
      release_date: "2026-12-18",
      apk_arm64_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-studio-v7.0/STAR_Studio_v7.0_Pure_arm64.apk",
      sha256_arm64: "3c3580334659edf0b07d59e7765b6a057e604889fde6fc7f746350fe1968e570",
      size_arm64_mb: 67,
      apk_universal_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-studio-v7.0/STAR_Studio_v7.0_Pure_Universal.apk",
      sha256_universal: "c851c74e9590ee82953c1d0287a746afbc316df07624784df3ec21edbbd2e823",
      size_universal_mb: 176.1,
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
      ? `${Number(a.size_arm64_mb).toFixed(1)} MB`
      : formatSize(a.size_universal_mb);
    setText("star-android-size", aSize);
    setText("star-android-notes", currentLang === "ar" ? (a.notes_ar || a.notes_en || "") : (a.notes_en || a.notes_ar || ""));
    const labelPhone = currentLang === "ar" ? "للهواتف الحديثة SHA-256:" : "Modern Phones SHA-256:";
    const labelAll = currentLang === "ar" ? "لجميع الهواتف والشاشات SHA-256:" : "All Phones & TVs SHA-256:";
    setText("star-android-hash-arm64", `${labelPhone} ${a.sha256_arm64 || "Pending"}`);
    setText("star-android-hash-uni", `${labelAll} ${a.sha256_universal || "Pending"}`);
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
    renderManifests();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
