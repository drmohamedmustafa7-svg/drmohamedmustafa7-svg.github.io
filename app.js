(() => {
  "use strict";

  const I18N = {
    ar: {
      brandTitle: "د. محمد مصطفى (DMM)",
      brandSub: "مركز تحميل وتحديث البرامج الرسمي",
      navHome: "الرئيسية",
      navPdf: "PDF Planet",
      navSpace: "Space Browser",
      navStar: "Star Player",
      navMdm: "Magic Download",
      copy: "نسخ",
      copied: "تم النسخ!",
      zoomHint: "اضغط للتكبير",
      loadingLabel: "جارٍ جلب أحدث إصدار...",
      footerCopy: "جميع الحقوق محفوظة",

      // Home Hero & Benefits Strip
      heroBadge: "بوابة التحميل الرسمية — إصدارات محدثة تلقائياً",
      heroTitle: "تصفح بلا إعلانات، مشاهدة بلا حدود، وتحميل بأقصى سرعة",
      heroDesc:
        "أربعة برامج متكاملة صُممت لتوفر وقتك وتحمي خصوصيتك وتمنحك تجربة يومية أسهل وأهدأ على الكمبيوتر والموبايل والشاشات — من قراءة وتحرير PDF بدون إنترنت إلى تصفح ومشاهدة وتحميل بأقصى سرعة.",
      heroExplore: "اختر برنامجك وابدأ",
      heroHow: "كيف يصلك التحديث تلقائياً؟",
      ben1Title: "خصوصية وهدوء تام",
      ben1Desc: "وداعاً للإعلانات والنوافذ المزعجة والتتبع بدون إذنك.",
      ben2Title: "توفير الوقت والإنترنت",
      ben2Desc: "تحميل أسرع وتصفح أخف يوفر باقتك ويحافظ على بطارية جهازك.",
      ben3Title: "كل أجهزتك متصلة بسهولة",
      ben3Desc: "ابدأ على الكمبيوتر وكمّل على الموبايل أو الشاشة بدون تعقيد.",
      ben4Title: "أمان وتحديث بلا مجهود",
      ben4Desc: "كل نسخة مفحوصة ومؤمّنة وتصل إليك تلقائياً دون فقدان بياناتك.",
      appsHeading: "أربعة برامج تعمل معاً لراحتك",
      appsSubheading: "افتح صفحة أي برنامج لتتعرف كيف يسهّل يومك، وتشاهد الصور الواقعية، وتختار النسخة المناسبة لجهازك.",

      // Badges & Common Actions
      win64: "للكمبيوتر (ويندوز)",
      spacePlatforms: "ويندوز وأندرويد",
      allPlatforms: "كمبيوتر وموبايل وشاشات",
      editionsBadge: "3 إصدارات رسمية",
      recommendedBadge: "موصى به",
      mobileBadge: "للموبايل",
      autoBadge: "تحديث تلقائي",
      offlineBadge: "محلي 100%",
      openPdfDetails: "اكتشف كل الأدوات والتحميل",
      ppQuickSetup: "نسخة الكمبيوتر (Setup.exe)",
      ppQuickPort: "النسخة المحمولة (ZIP)",
      ppQuickApk: "تطبيق أندرويد (APK)",
      pdfCardDesc:
        "قارئ ومحرّر ومحول PDF وOCR عربي/إنجليزي كامل يعمل على جهازك بدون إنترنت أو اشتراكات — مع طمس آمن حقيقي وتشفير AES-256.",
      pdfBen1: "قراءة وبحث عربي BiDi دقيق مع تعليقات ISO ودمج وتقسيم",
      pdfBen2: "تحويل DOCX/XLSX/PPTX/HTML/TXT/صور وOCR محلي بـ Tesseract 5",
      pdfBen3: "حفظ ذري آمن (Save As افتراضياً) وتطبيق أندرويد بلا صلاحية INTERNET",
      openSpaceDetails: "اكتشف الفوائد والنسخ",
      openStarDetails: "الصور والشرح والـ 3 إصدارات",
      openDetails: "اكتشف الفوائد والتحميل",
      directDownload: "تحميل للكمبيوتر",
      chooseEditionBtn: "اختر نسختك وحمّل الآن",
      galleryBtn: "شاهد الصور",
      downloadSetup: "تحميل للكمبيوتر (النسخة الكاملة)",
      compactSetup: "نسخة الملفات المباشرة",
      portableZip: "تحميل النسخة المحمولة",
      quickPc: "نسخة الكمبيوتر (ويندوز)",
      quickSpaceAndroid: "نسخة الموبايل (أندرويد)",
      quickModern: "للهواتف الحديثة",
      quickAll: "جميع الهواتف والشاشات",
      quickAllTablets: "لجميع الهواتف والتابلت",

      // Home Card Benefits Copy
      spaceCardDesc:
        "استعد هدوء تصفحك وسرعة جهازك — خصوصية كاملة بدون إعلانات أو تتبع، مع مزامنة آمنة بين الكمبيوتر والموبايل.",
      spaceBen1: "صفحات أنظف وأسرع بدون إعلانات عربية أو عالمية مزعجة",
      spaceBen2: "افصل حسابات العمل والحياة الشخصية بسهولة بدون تسجيل خروج",
      spaceBen3: "كلمات مرورك وذكاء اصطناعي خاص تحت سيطرتك وحدك",
      starUnifiedDesc:
        "مشاهدة واستماع مريح لكل محتواك في مكان واحد — على الكمبيوتر والموبايل والشاشات والسيارة بدون تقطيع.",
      starBen1: "شغّل أي فيديو أو صوت أو راديو فوراً دون الحاجة لبرامج إضافية",
      starBen2: "تحكم مريح في الموبايل، ريموت الشاشة، وأزرار كبيرة للسيارة",
      starBen3: "انقل قوائمك ومفضلاتك بين أجهزتك بنسخة احتياطية واحدة",
      mdmDesc:
        "اختصر وقت الانتظار وحمّل ملفاتك وفيديوهاتك بأقصى سرعة خطك — بدون انقطاع أو ضياع ما تم تحميله.",
      mdmBen1: "أنهِ تحميلاتك الكبيرة بسرعة مضاعفة واستكمل من حيث توقفت",
      mdmBen2: "احفظ فيديوهات الإنترنت بجودتها الكاملة بضغطة واحدة",
      mdmBen3: "خفيف على جهازك ويوفر مواردك أثناء العمل والألعاب",

      // Auto-Update Section
      howHeading: "كيف تستفيد من التحديث التلقائي؟",
      howSubheading: "وداعاً للبحث عن روابط جديدة أو إعادة التثبيت من الصفر — كل تحسين جديد يصل إليك بأمان.",
      step1Title: "راحة بال بمجرد الفتح",
      step1Desc: "عند فتح أي برنامج من برامج د. محمد مصطفى (DMM)، يطمئن بهدوء في الخلفية إن كان هناك تحسين أحدث دون إبطاء جهازك.",
      step2Title: "وضوح كامل قبل التحديث",
      step2Desc: "تظهر لك رسالة واضحة تخبرك ما الجديد وحجم الملف لتقرر التحديث في الوقت المناسب لك.",
      step3Title: "ترقية آمنة تحفظ كل بياناتك",
      step3Desc: "يتم التحقق من سلامة الملف تلقائياً وتثبيته فوق نسختك الحالية مع بقاء كل إعداداتك وقوائمك كما هي.",

      // Shared Product Section Titles
      galleryTitle: "لقطات واقعية من داخل البرنامج",
      gallerySub: "اضغط على أي صورة لعرضها بالحجم الكامل.",
      galleryMobileHead: "صور نسخة الموبايل والشاشات (Android & TV)",
      galleryPcHead: "صور نسخة الكمبيوتر (Windows PC)",
      guideTitle: "ابدأ في دقيقة واحدة",
      faqTitle: "الأسئلة الشائعة",
      otherAppsTitle: "برامج أخرى من د. محمد مصطفى (DMM)",

      // Space Browser Page
      spacePageTitle: "Space Browser — تصفح أسرع وأهدأ وأكثر خصوصية | د. محمد مصطفى (DMM)",
      spaceHeroTitle: "Space Browser",
      spaceHeroSub: "متصفح صُمم ليحمي وقتك وتركيزك وخصوصيتك — يفتح المواقع بسرعة بدون إعلانات مزعجة، ينظّم حساباتك وملفاتك بذكاء، ويتكامل مع موبايلك ومشغل Star Player ومدير التحميل.",
      spaceEditionsTitle: "اختر نسختك من Space Browser",
      spaceEditionsSub: "ثلاث نسخ رسمية تغطي جميع أجهزتك: الكمبيوتر (ويندوز)، والهواتف الحديثة، وجميع الهواتف الأخرى والتابلت.",
      spaceEdPcTitle: "نسخة الكمبيوتر (ويندوز)",
      spaceEdPcSub: "التجربة الكاملة لسطح المكتب — سرعة عالية، تنظيم للمهام، وتكامل مباشر مع Star Player و Magic Download.",
      spaceEdApkTitle: "للهواتف الحديثة",
      spaceEdApkSub: "تطبيق الأندرويد المخصّص للهواتف الحديثة بأعلى أداء وأقل استهلاك للمساحة والبطارية مع دعم الإضافات الحقيقية.",
      spaceEdUniTitle: "لجميع الهواتف الأخرى والتابلت",
      spaceEdUniSub: "النسخة الشاملة التي تعمل على جميع الهواتف والأجهزة اللوحية (التابلت) وجميع المعالجات بدون استثناء.",
      spaceEdPortTitle: "النسخة المحمولة للكمبيوتر",
      spaceEdPortSub: "احمل متصفحك وإعداداتك في فلاشة وشغّله على أي جهاز ويندوز فوراً بدون تثبيت أو ترك أثر.",
      spaceAndroidBtn: "تحميل للهواتف الحديثة",
      spaceUniBtn: "تحميل لجميع الهواتف والتابلت",
      spaceCap1: "واجهة هادئة ومريحة تركز على المحتوى فقط مع حماية مفعّلة",
      spaceCapMob: "نسخة الموبايل: تصفح نظيف بلا إعلانات وزر مباشر للتشغيل في Star Player",
      spaceCap2: "تحكم بسيط وواضح في خصوصيتك وتوفير استهلاك الجهاز",
      spaceCap3: "أمان كلمات مرورك ونقل بياناتك بين أجهزتك بدون وسطاء",
      benefitsHeading: "كيف يغيّر Space Browser تجربتك اليومية؟",
      spaceFeat1T: "راحة عينيك وباقة الإنترنت",
      spaceFeat1D: "يمنع الإعلانات العربية والعالمية والنوافذ المنبثقة قبل ظهورها، فتفتح الصفحات فوراً وتوفر استهلاك الإنترنت والبطارية.",
      spaceFeat2T: "تركيز أعلى وتنظيم بلا فوضى",
      spaceFeat2D: "رتّب عملك في تبويبات رأسية واضحة، وافتح أكثر من حساب بدون تسجيل خروج، واعرض صفحتين جنباً إلى جنب لإنجاز أسرع.",
      spaceFeat3T: "أمان تام لحساباتك وكلمات مرورك",
      spaceFeat3D: "احفظ كلمات مرورك مشفّرة على جهازك، أنشئ كلمات قوية بضغطة، واعرف إن كانت أي كلمة قد تسرّبت قبل أن تتعرض للخطر.",
      spaceFeat4T: "افهم وأنجز أسرع بمساعدك الخاص",
      spaceFeat4D: "لخّص المقالات الطويلة وترجم أي نص محدد فوراً — على جهازك مباشرة أو بمفتاحك الخاص دون مشاركة بياناتك مع وسطاء.",
      spaceFeat5T: "مشاهدة وتحميل بضغطة واحدة",
      spaceFeat5D: "بمجرد تشغيل أي فيديو على صفحة، يتيح لك إرساله فوراً إلى Star Player للمشاهدة المريحة أو Magic Download لحفظه بأقصى سرعة.",
      spaceFeat6T: "مفضلاتك معك في كل مكان بأمان",
      spaceFeat6D: "زامِن بياناتك بين الكمبيوتر والموبايل بعبارة سرية خاصة بك وحدك — لا أحد غيرك يستطيع قراءتها.",
      spaceGuide1T: "1. اختر النسخة المناسبة لجهازك",
      spaceGuide1D: "حمّل نسخة الكمبيوتر (ويندوز)، أو نسخة الهواتف الحديثة، أو النسخة الشاملة لجميع الهواتف الأخرى والتابلت.",
      spaceGuide2T: "2. انقل بياناتك بسهولة",
      spaceGuide2D: "يمكنك استيراد مفضلاتك وإضافاتك من متصفحك القديم خلال ثوانٍ لتشعر وكأنك في مكانك المعتاد.",
      spaceGuide3T: "3. اربط موبايلك بالكمبيوتر",
      spaceGuide3D: "امسح رمز QR أو استخدم عبارة الاسترداد السرية لتصل مفضلاتك وكلمات مرورك لهاتفك مشفّرة بالكامل.",
      spaceGuide4T: "4. استمتع بالتحديثات التلقائية",
      spaceGuide4D: "عند توفر تحسينات جديدة يخبرك المتصفح تلقائياً ويحدّث نفسه بأمان مع بقاء كل بياناتك.",
      spaceFaq1Q: "هل بياناتي وكلمات مروري مرسلة لأي سيرفر خارجي؟",
      spaceFaq1A: "أبداً — كل شيء محفوظ ومشفّر على جهازك، وحتى عند تفعيل المزامنة بين الكمبيوتر والموبايل تبقى البيانات مشفّرة بعبارتك السرية وحدك.",
      spaceFaq2Q: "هل يقبل إضافات Chrome المألوفة؟",
      spaceFaq2A: "نعم، يعمل بمحرك ويب حديث متوافق مع أغلب إضافات المتجر ومواقع الويب المعقدة مثل يوتيوب ومنصات الدراسة والعمل.",
      spaceFaq3Q: "ما الفرق بين نسخة الكمبيوتر والنسخة المحمولة؟",
      spaceFaq3A: "نسخة الكمبيوتر تُثبَّت كمتصفحك الأساسي مع التحديث التلقائي، أما المحمولة فتعمل من أي مجلد أو فلاشة بدون تثبيت.",

      // Star Player Page (NO لايت / Lite!)
      starPageTitle: "Star Player — للكمبيوتر والموبايل والشاشات | د. محمد مصطفى (DMM)",
      starHeroTitle: "Star Player",
      starHeroSub: "تجربة مشاهدة واستماع مريحة تجمع لك الفيديو والصوتيات والراديو والقنوات في تطبيق واحد على الكمبيوتر والموبايل والشاشة والسيارة — مع حفظ بياناتك وتحديث تلقائي مستمر.",
      editionsTitle: "اختر نسختك من Star Player",
      editionsSub: "برنامج واحد بـ 3 إصدارات رسمية — حمل النسخة المناسبة لجهازك مباشرة واستمتع بتجربة مستقرة.",
      edPcTitle: "نسخة الكمبيوتر (ويندوز)",
      edPcSub: "استمتع بصورة فائقة الوضوح وصوت نقي وسرعة استجابة مذهلة على ويندوز 10 و 11.",
      edPcBtn: "تحميل نسخة الكمبيوتر",
      edModernTitle: "للهواتف الحديثة",
      edModernSub: "حجم أصغر وتشغيل أسرع مُحسَّن لأغلب هواتف الأندرويد الحديثة مع كامل المميزات.",
      edModernBtn: "تحميل للهواتف الحديثة",
      edAllTitle: "جميع الهواتف والشاشات",
      edAllSub: "النسخة الشاملة لتشغيل مضمون على جميع الهواتف والأجهزة الأقدم وشاشات Android TV والسيارة.",
      edAllBtn: "تحميل لجميع الهواتف والشاشات",
      starMobCap1: "وصول سريع لمكتبتك ومشاهدة مريحة للعين بواجهة داكنة",
      starMobCap2: "صوت نقي وتخصيص كامل للراديو والموسيقى في جيبك",
      starMobCap3: "نفس التجربة المألوفة على هاتفك وتلفازك وفي سيارتك",
      starPcCap1: "مشاهدة سينمائية سلسة وتحكم كامل بلمسة واحدة على الكمبيوتر",
      starPcCap2: "اكتشف قنوات الراديو والمحتوى الصوتي المفضل بسهولة",
      starPcCap3: "استمتع بملفاتك المحفوظة في أي وقت بدون إنترنت",
      benefitsHeadingStar: "لماذا يفضل المستخدمون Star Player؟",
      starFeat1T: "يشغّل كل شيء دون عناء",
      starFeat1D: "لا مزيد من رسائل \"صيغة غير مدعومة\" — افتح أي فيديو أو ملف صوت أو بث مباشر بسلاسة فائقة.",
      starFeat2T: "النسخة المثالية لكل جهاز تملكه",
      starFeat2D: "اختر نسخة الكمبيوتر لويندوز، أو نسخة الهواتف الحديثة لحجم أخف وأسرع، أو النسخة الشاملة لجميع الهواتف والشاشات.",
      starFeat3T: "تجربة صوت وصورة على مزاجك",
      starFeat3D: "اضبط الصوت كما تحب، استمع في الخلفية أثناء استخدام تطبيقات أخرى، وتابع المشاهدة في نافذة صغيرة.",
      starFeat4T: "راحة تامة في البيت وعلى الطريق",
      starFeat4D: "تصميم مريح للمس على الموبايل، ودعم سهل لريموت التلفاز، وأزرار واضحة وكبيرة لقيادة آمنة.",
      starFeat5T: "مفضلاتك لا تضيع أبداً",
      starFeat5D: "انقل قوائمك وإعداداتك المفضلة بين الكمبيوتر والموبايل بملف احتياطي واحد خلال ثوانٍ.",
      starFeat6T: "محدّث دائماً بدون مجهود",
      starFeat6D: "يتحقق من التحديثات الجديدة ويثبّتها بأمان فوق نسختك الحالية بدون مسح أي إعدادات أو قوائم.",
      starGuide1T: "1. اختر الإصدار المناسب",
      starGuide1D: "للكمبيوتر حمّل نسخة ويندوز. للهواتف الحديثة اختر نسخة الهواتف الحديثة، وللشاشات والأجهزة الأقدم اختر جميع الهواتف والشاشات.",
      starGuide2T: "2. التثبيت على الكمبيوتر",
      starGuide2D: "افتح ملف التثبيت بعد التحميل — يتم التحديث فوق أي إصدار سابق مع الحفاظ على إعداداتك وقوائمك.",
      starGuide3T: "3. التثبيت على الموبايل أو الشاشة",
      starGuide3D: "افتح الملف المحمّل واضغط تثبيت، واسمح بالتثبيت من مصادر غير معروفة عند الطلب لأول مرة.",
      starGuide4T: "4. استقبال التحديثات تلقائياً",
      starGuide4D: "يظهر إشعار التحديث تلقائياً عند التشغيل، أو يدوياً من الإعدادات في أي وقت.",
      shortcutsTitle: "أهم اختصارات لوحة المفاتيح (الكمبيوتر)",
      scSpace: "تشغيل / إيقاف مؤقت",
      scF: "ملء الشاشة Fullscreen",
      scM: "كتم / تشغيل الصوت",
      scN: "تبديل الوضع الليلي Night Mode",
      scF7: "فتح / إخفاء جناح Studio",
      scF9: "فتح / إخفاء قائمة التشغيل",
      scF5: "فتح الإعدادات والتفضيلات",
      scZ: "تحديد نقطة التكرار A-B Loop",
      starFaq1Q: "ما الفرق بين نسخة الهواتف الحديثة ونسخة جميع الهواتف والشاشات؟",
      starFaq1A: "نسخة الهواتف الحديثة أصغر حجماً ومُحسَّنة لأغلب هواتف الأندرويد الحديثة مع كامل المميزات، أما نسخة جميع الهواتف والشاشات فتعمل على كل الهواتف والأجهزة الأقدم وشاشات Android TV والسيارة.",
      starFaq2Q: "هل نسخة الكمبيوتر والموبايل بنفس المميزات والبيانات؟",
      starFaq2A: "نعم، هما إصداران لبرنامج Star Player الموحد، ويمكنك نقل قوائم التشغيل والإعدادات والمفضلات بينهما بملف نسخ احتياطي واحد.",
      starFaq3Q: "هل التحديث التلقائي يحذف إعداداتي أو يطلب مسح التطبيق؟",
      starFaq3A: "أبداً — سواء على الويندوز أو الأندرويد يتم التحديث فوق النسخة الحالية مباشرة مع بقاء كل بياناتك وإعداداتك كما هي.",

      // MDM Page
      mdmPageTitle: "Magic Download Manager — تحميل أسرع وتنظيم أذكى | د. محمد مصطفى (DMM)",
      mdmHeroTitle: "Magic Download Manager",
      mdmHeroSub: "استفد من كامل سرعة الإنترنت لديك وحمّل ملفاتك وفيديوهاتك في وقت أقل وبأعلى استقرار — مع استكمال تلقائي عند انقطاع الشبكة.",
      mdmCap1: "تابع كل تحميلاتك ونظّم ملفاتك في مجلدات واضحة تلقائياً",
      mdmCap2: "راقب السرعة الفعلية واستمتع بتحميل أسرع وأكثر ثباتاً",
      mdmCap3: "التقط الفيديوهات من متصفحك بضغطة واحدة واحفظها بجودتها",
      benefitsHeadingMdm: "ماذا يوفّر لك Magic Download Manager؟",
      mdmFeat1T: "وقت انتظار أقل بكثير",
      mdmFeat1D: "يقسم الملفات بذكاء ليصل بك لأقصى سرعة خط الإنترنت، ويعوّض تلقائياً عن أي اتصال بطيء.",
      mdmFeat2T: "احتفظ بفيديوهاتك للمشاهدة لاحقاً",
      mdmFeat2D: "احفظ الفيديوهات والبثوث بأعلى جودة وصوت متكامل لتشاهدها في أي وقت بدون إنترنت.",
      mdmFeat3T: "يعمل مع متصفحك المفضل فوراً",
      mdmFeat3D: "يتكامل بسلاسة مع Space Browser و Chrome و Edge و Brave و Firefox دون أي خطوات معقدة.",
      mdmFeat4T: "خفيف لا يبطئ جهازك أبداً",
      mdmFeat4D: "يعمل بهدوء في الخلفية بأقل استهلاك للذاكرة حتى أثناء اللعب أو العمل على برامج ثقيلة.",
      mdmFeat5T: "جدول تحميلاتك كما يناسبك",
      mdmFeat5D: "اترك الملفات الكبيرة تتحمل ليلاً، وحدّد سرعة قصوى حتى لا يؤثر التحميل على تصفحك اليومي.",
      mdmFeat6T: "محدّث وآمن تلقائياً",
      mdmFeat6D: "يصلك إشعار بكل نسخة جديدة مع فحص سلامة تلقائي وتحديث مباشر يحفظ قائمة تحميلاتك.",
      mdmGuide1T: "1. التثبيت أو التشغيل المحمول",
      mdmGuide1D: "حمّل النسخة الكاملة وثبّتها بضغطتين، أو استخدم النسخة المحمولة للتشغيل المباشر من أي فلاشة.",
      mdmGuide2T: "2. اربط متصفحك",
      mdmGuide2D: "فعّل الإضافة على متصفحك ليظهر زر التحميل فوق الفيديوهات ويلتقط روابط الملفات تلقائياً.",
      mdmGuide3T: "3. حمّل بأقصى سرعة",
      mdmGuide3D: "انسخ أي رابط ليبدأ فوراً، ونظّم ملفاتك في تصنيفات واضحة أو طوابير تحميل مجدولة.",
      mdmGuide4T: "4. استمتع بالتحديث التلقائي",
      mdmGuide4D: "عند إصدار أي نسخة جديدة سيظهر لك إشعار داخل البرنامج — وافق ليتم التحديث فوراً بأمان.",
      mdmFaq1Q: "ما الفرق بين النسخة الكاملة ونسخة الملفات المباشرة؟",
      mdmFaq1A: "النسخة الكاملة جاهزة بكل أدوات تحميل الفيديوهات من المواقع، بينما نسخة الملفات المباشرة صغيرة جداً ومناسبة لمن يريد تحميل الملفات العادية فقط.",
      mdmFaq2Q: "ما هي متطلبات التشغيل؟",
      mdmFaq2A: "يعمل على Windows 10 و Windows 11 (64 بت) بدون الحاجة لأي برامج إضافية.",
      mdmFaq3Q: "ماذا لو ظهرت رسالة Windows SmartScreen عند التشغيل؟",
      mdmFaq3A: "لأن الملفات مستقلة بدون شهادة مدفوعة، اضغط More info ثم Run anyway — ويمكنك مطابقة بصمة التحقق الموجودة هنا للتأكد التام."
    },
    en: {
      brandTitle: "Dr Mohamed Moustafa (DMM)",
      brandSub: "Official Software Portal",
      navHome: "Home",
      navPdf: "PDF Planet",
      navSpace: "Space Browser",
      navStar: "Star Player",
      navMdm: "Magic Download",
      copy: "Copy",
      copied: "Copied!",
      zoomHint: "Click to zoom",
      loadingLabel: "Checking latest release...",
      footerCopy: "All rights reserved",

      heroBadge: "Official Release Portal — Always Up To Date",
      heroTitle: "Ad-Free Browsing, Effortless Playback, Full-Speed Downloads",
      heroDesc:
        "Four connected apps built to save your time, protect your privacy, and make everyday computing calmer across PC, phones, and TVs — from 100% offline PDF editing & OCR to fast ad-free browsing, media, and downloads.",
      heroExplore: "Choose Your App",
      heroHow: "How Updates Reach You",
      ben1Title: "Total Privacy & Calm",
      ben1Desc: "Say goodbye to intrusive ads, popups, and silent tracking.",
      ben2Title: "Save Time & Data",
      ben2Desc: "Faster downloads and lighter browsing save bandwidth and battery.",
      ben3Title: "All Your Devices Connected",
      ben3Desc: "Start on desktop and continue on your phone or TV seamlessly.",
      ben4Title: "Safe, Effortless Updates",
      ben4Desc: "Every release is verified and upgrades in place without losing data.",
      appsHeading: "Four Apps Working Together For You",
      appsSubheading: "Open any app to see how it improves your day, inspect real photos, and grab the right edition.",

      win64: "Windows PC",
      spacePlatforms: "Windows & Android",
      allPlatforms: "PC, Phones & TVs",
      editionsBadge: "3 Official Editions",
      recommendedBadge: "Recommended",
      mobileBadge: "Android",
      autoBadge: "Auto-Update",
      offlineBadge: "100% Offline",
      openPdfDetails: "Explore Tools & Download",
      ppQuickSetup: "Windows Setup (Setup.exe)",
      ppQuickPort: "Portable Edition (ZIP)",
      ppQuickApk: "Android App (APK)",
      pdfCardDesc:
        "Complete bilingual (AR/EN) PDF reader, editor, converter & local OCR suite running 100% offline with true raster redaction and AES-256 security.",
      pdfBen1: "Accurate Arabic BiDi reading & search, ISO annotations, merge & split",
      pdfBen2: "Local DOCX/XLSX/PPTX/HTML/TXT/image conversion & Tesseract 5 OCR",
      pdfBen3: "Atomic Save As default & Android APK with ZERO INTERNET permission",
      openSpaceDetails: "Benefits & Editions",
      openStarDetails: "Photos, Guide & 3 Editions",
      openDetails: "Benefits & Download",
      directDownload: "Download for Windows",
      chooseEditionBtn: "Choose Your Edition",
      galleryBtn: "View Photos",
      downloadSetup: "Download Full Version (Windows)",
      compactSetup: "Direct Files Edition",
      portableZip: "Download Portable Edition",
      quickPc: "Windows PC Edition",
      quickSpaceAndroid: "Android Phone Edition",
      quickModern: "Modern Phones",
      quickAll: "All Phones & TVs",
      quickAllTablets: "All Phones & Tablets",

      spaceCardDesc:
        "Reclaim calm, fast browsing — true privacy with zero ads or tracking, plus encrypted sync between PC and phone.",
      spaceBen1: "Cleaner, faster pages free of Arabic & global ads",
      spaceBen2: "Separate work and personal accounts without logging out",
      spaceBen3: "Passwords and private AI kept strictly under your control",
      starUnifiedDesc:
        "Comfortable viewing and listening for all your media in one place — on PC, phones, smart TVs, and cars.",
      starBen1: "Play virtually any video, audio, or radio without extra apps",
      starBen2: "Comfort-first phone UI, TV remote support & big car controls",
      starBen3: "Move playlists and favorites between devices with one backup",
      mdmDesc:
        "Cut waiting time and download files and web videos at your line's full speed — with automatic resume.",
      mdmBen1: "Finish large downloads much faster and resume after drops",
      mdmBen2: "Save web videos in full quality with a single click",
      mdmBen3: "Stays ultra-light so your PC never slows down",

      howHeading: "How Built-in Auto-Update Helps You",
      howSubheading: "No more hunting for download links or reinstalling from scratch — every improvement arrives safely.",
      step1Title: "Peace of Mind at Launch",
      step1Desc: "When you open any DMM app, it quietly checks for improvements in the background without slowing startup.",
      step2Title: "Clear Summary Before Updating",
      step2Desc: "See what's new and the download size clearly so you choose when to upgrade.",
      step3Title: "Safe Upgrade Keeping Your Data",
      step3Desc: "Integrity is verified automatically and installs right over your existing setup with all preferences intact.",

      galleryTitle: "Real Photos & Interface Previews",
      gallerySub: "Click any photo to inspect it in full size.",
      galleryMobileHead: "Mobile & TV Photos (Android)",
      galleryPcHead: "Desktop Screenshots (Windows PC)",
      guideTitle: "Get Started in a Minute",
      faqTitle: "Frequently Asked Questions",
      otherAppsTitle: "More Apps from Dr Mohamed Moustafa (DMM)",

      spacePageTitle: "Space Browser — Faster, Calmer, Private Browsing | Dr Mohamed Moustafa (DMM)",
      spaceHeroTitle: "Space Browser",
      spaceHeroSub: "Built to protect your time, focus, and privacy — loads pages fast without distracting ads, organizes your accounts effortlessly, and connects seamlessly with Star Player and Magic Download.",
      spaceEditionsTitle: "Choose Your Space Browser Edition",
      spaceEditionsSub: "Three official editions covering every device: Windows PC, Modern Phones, and All Other Phones & Tablets.",
      spaceEdPcTitle: "Windows PC Edition",
      spaceEdPcSub: "The complete desktop experience — fast performance, organized workflows, and 1-click Star Player & MDM handoff.",
      spaceEdApkTitle: "Modern Phones",
      spaceEdApkSub: "Optimized Android edition for modern phones delivering top speed, lower download size, and full live extensions.",
      spaceEdUniTitle: "All Phones & Tablets",
      spaceEdUniSub: "Universal Android build compatible with all other phones, tablets, and architectures without exception.",
      spaceEdPortTitle: "Portable Windows Edition",
      spaceEdPortSub: "Carry your browser on a USB drive and launch anywhere on Windows without installing or leaving traces.",
      spaceAndroidBtn: "Download for Modern Phones",
      spaceUniBtn: "Download for All Phones & Tablets",
      spaceCap1: "Calm, uncluttered interface focused purely on content with protection active",
      spaceCapMob: "Android edition: clean ad-free browsing with direct Play in Star Player pill",
      spaceCap2: "Clear, simple controls over privacy and device performance",
      spaceCap3: "Your passwords and cross-device sync locked down with zero middlemen",
      benefitsHeading: "How Space Browser Improves Your Day",
      spaceFeat1T: "Easier on Your Eyes & Data Plan",
      spaceFeat1D: "Stops Arabic and global ads and popups before they load, giving you instant pages and longer battery life.",
      spaceFeat2T: "Sharper Focus, Zero Tab Chaos",
      spaceFeat2D: "Organize work in clean vertical tabs, keep multiple accounts logged in separately, and view two pages side by side.",
      spaceFeat3T: "Peace of Mind for Every Login",
      spaceFeat3D: "Store passwords encrypted on your device, create strong ones in a click, and check for leaks safely.",
      spaceFeat4T: "Understand & Work Faster With Private AI",
      spaceFeat4D: "Summarize long pages and translate selections directly on your device or using your own key — no middlemen.",
      spaceFeat5T: "One-Click Viewing & Downloading",
      spaceFeat5D: "Send any detected page video straight to Star Player for comfortable playback or Magic Download to keep offline.",
      spaceFeat6T: "Your Bookmarks Everywhere, Encrypted",
      spaceFeat6D: "Sync between PC and Android using a private recovery phrase only you hold — nobody else can read it.",
      spaceGuide1T: "1. Pick Your Device Edition",
      spaceGuide1D: "Download Windows PC for desktop, Modern Phones for newer Android devices, or Universal for all other phones and tablets.",
      spaceGuide2T: "2. Bring Your Data Over",
      spaceGuide2D: "Import bookmarks and familiar extensions from your previous browser in seconds.",
      spaceGuide3T: "3. Link Your Phone Securely",
      spaceGuide3D: "Scan the QR code or enter your recovery phrase to sync bookmarks and passwords encrypted end-to-end.",
      spaceGuide4T: "4. Enjoy Automatic Improvements",
      spaceGuide4D: "Space Browser notifies you when updates arrive and upgrades safely while keeping everything intact.",
      spaceFaq1Q: "Are my data or passwords sent to any third-party server?",
      spaceFaq1A: "Never. Everything stays encrypted on your device, and optional PC-to-phone sync stays locked under your own secret phrase.",
      spaceFaq2Q: "Can I use familiar Chrome extensions?",
      spaceFaq2A: "Yes — it runs on a modern web engine compatible with popular extensions and everyday sites like YouTube and work tools.",
      spaceFaq3Q: "What is the difference between Windows Setup and Portable?",
      spaceFaq3A: "Setup integrates as your regular desktop browser with auto-updates, while Portable runs from any folder or USB without installing.",

      starPageTitle: "Star Player — Windows PC, Android & TV | Dr Mohamed Moustafa (DMM)",
      starHeroTitle: "Star Player",
      starHeroSub: "A comfortable viewing and listening hub uniting video, audio, radio, and playlists across Windows PC, Android phones, Smart TVs, and cars — with unified backups and automatic updates.",
      editionsTitle: "Choose Your Star Player Edition",
      editionsSub: "One unified app with 3 official editions — download the exact build for your device.",
      edPcTitle: "Windows PC Edition",
      edPcSub: "Enjoy sharp visuals, crisp sound, and instant responsiveness on Windows 10 & 11.",
      edPcBtn: "Download for Windows",
      edModernTitle: "Modern Phones",
      edModernSub: "Smaller footprint and faster launch optimized for most modern 64-bit Android phones with full features.",
      edModernBtn: "Download for Modern Phones",
      edAllTitle: "All Phones & TVs",
      edAllSub: "Universal build guaranteed to run on every Android phone, older devices, Android TV & car units.",
      edAllBtn: "Download for All Phones & TVs",
      starMobCap1: "Quick access to your library with an eye-friendly dark interface",
      starMobCap2: "Clear audio and full customization for radio & music on the go",
      starMobCap3: "The same familiar experience across your phone, TV, and car",
      starPcCap1: "Smooth cinema-grade playback and 1-click controls on Windows PC",
      starPcCap2: "Discover favorite radio stations and audio channels effortlessly",
      starPcCap3: "Enjoy your saved files anytime, even offline",
      benefitsHeadingStar: "Why Users Love Star Player",
      starFeat1T: "Plays Everything Without Hassle",
      starFeat1D: "No more 'unsupported format' errors — open video, audio, or live streams smoothly.",
      starFeat2T: "The Right Fit for Every Device",
      starFeat2D: "Choose Windows PC for desktop, Modern Phones for newer Androids, or All Phones & TVs for every screen.",
      starFeat3T: "Audio & Video Tuned to Your Taste",
      starFeat3D: "Customize sound, keep listening in the background, or watch in a small floating window.",
      starFeat4T: "Comfortable at Home & on the Road",
      starFeat4D: "Touch-first phone design, effortless TV remote navigation, and large buttons for safer driving.",
      starFeat5T: "Never Lose Your Favorites",
      starFeat5D: "Move playlists and settings between Windows PC and Android using a single backup file.",
      starFeat6T: "Always Up to Date Effortlessly",
      starFeat6D: "Automatically checks and safely installs updates over your current app without wiping data.",
      starGuide1T: "1. Pick the Right Edition",
      starGuide1D: "Choose Windows PC for desktop, Modern Phones for newer phones, or All Phones & TVs for older devices & TVs.",
      starGuide2T: "2. Install on Windows",
      starGuide2D: "Run the Windows installer. Previous versions upgrade in place without losing your settings.",
      starGuide3T: "3. Install on Phone or TV",
      starGuide3D: "Open the downloaded file and tap Install; allow 'Install unknown apps' once when prompted.",
      starGuide4T: "4. Automatic Future Updates",
      starGuide4D: "Updates appear automatically at launch, or check manually anytime from Settings.",
      shortcutsTitle: "Essential Keyboard Shortcuts (Windows PC)",
      scSpace: "Play / Pause",
      scF: "Toggle Fullscreen",
      scM: "Mute / Unmute",
      scN: "Toggle Night Mode",
      scF7: "Toggle Studio Wing",
      scF9: "Toggle Playlist Wing",
      scF5: "Open Preferences",
      scZ: "Set A-B Loop Points",
      starFaq1Q: "What is the difference between Modern Phones and All Phones & TVs?",
      starFaq1A: "Modern Phones is smaller and optimized for most modern Android phones with full features. All Phones & TVs runs on every Android phone, older hardware, TVs, and car units.",
      starFaq2Q: "Do Windows PC and Android share the same data?",
      starFaq2A: "Yes. Both are editions of Star Player and exchange playlists, favorites, and settings via a single backup file.",
      starFaq3Q: "Do I need to uninstall before updating?",
      starFaq3A: "No. Updates install directly over your existing version on both Windows and Android while preserving all data.",

      mdmPageTitle: "Magic Download Manager — Faster Downloads & Smart Organization | Dr Mohamed Moustafa (DMM)",
      mdmHeroTitle: "Magic Download Manager",
      mdmHeroSub: "Get the full speed of your internet connection and finish files and videos faster with rock-solid stability — plus automatic resume after drops.",
      mdmCap1: "Track every download and keep files neatly sorted in folders automatically",
      mdmCap2: "Monitor live speeds and enjoy noticeably faster, steadier downloads",
      mdmCap3: "Catch web videos in one click and save them in full quality",
      benefitsHeadingMdm: "What Magic Download Manager Saves You",
      mdmFeat1T: "Far Less Waiting Time",
      mdmFeat1D: "Splits downloads smartly to reach your full connection speed and automatically compensates for slow paths.",
      mdmFeat2T: "Keep Web Videos for Offline Viewing",
      mdmFeat2D: "Save videos and streams in crisp quality with merged audio so you can watch anytime offline.",
      mdmFeat3T: "Works With Your Browser Instantly",
      mdmFeat3D: "Integrates smoothly with Space Browser, Chrome, Edge, Brave, and Firefox without complex setup.",
      mdmFeat4T: "Ultra-Light — Never Slows Your PC",
      mdmFeat4D: "Runs quietly in the background using minimal memory even while gaming or multitasking.",
      mdmFeat5T: "Schedule Downloads Around Your Day",
      mdmFeat5D: "Let large downloads finish overnight and cap speed so everyday browsing stays snappy.",
      mdmFeat6T: "Updated & Verified Automatically",
      mdmFeat6D: "Notifies you of new releases, verifies file integrity, and upgrades while preserving your queue.",
      mdmGuide1T: "1. Install or Run Portable",
      mdmGuide1D: "Install the Full edition in two clicks, or extract the Portable edition to run from any USB drive.",
      mdmGuide2T: "2. Connect Your Browser",
      mdmGuide2D: "Enable the extension to show a 1-click download button over web videos and catch file links automatically.",
      mdmGuide3T: "3. Download at Full Speed",
      mdmGuide3D: "Copy any link to start instantly, and organize files in categories or scheduled queues.",
      mdmGuide4T: "4. Enjoy Automatic Updates",
      mdmGuide4D: "When a new version ships, click Yes inside the app to upgrade immediately and safely.",
      mdmFaq1Q: "What is the difference between Full and Direct Files editions?",
      mdmFaq1A: "The Full edition includes ready-to-use tools for web videos, while Direct Files is tiny and ideal if you only download regular files.",
      mdmFaq2Q: "What are the system requirements?",
      mdmFaq2A: "Windows 10 or Windows 11 (64-bit). Zero extra runtime frameworks required.",
      mdmFaq3Q: "Why does Windows SmartScreen appear on first run?",
      mdmFaq3A: "Independent unsigned binaries trigger SmartScreen initially. Click More info -> Run anyway and verify the checksum shown above."
    }
  };

  // Offline/file:// fallback only — live fetch from ./updates/*.json always takes priority.
  const FALLBACK_MANIFESTS = {
    space: {
      version: "2.7.0",
      apk_version: "2.7.0",
      release_date: "2026-12-22",
      download_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/space-browser-v2.7/Space_Browser_v2.7_Setup.exe",
      portable_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/space-browser-v2.7/Space_Browser_v2.7_Portable.zip",
      apk_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/space-browser-v2.7/Space_Browser_v2.7_Android.apk",
      apk_universal_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/space-browser-v2.7/Space_Browser_v2.7_Android_Universal.apk",
      sha256: "3b65cb48e0f38c42f9c8afe19a46892ac99ac0b5eda2732f1621bee6a42f6d3d",
      portable_sha256: "01f2dae6896e7801712fce96595e7a07647902a237a5a647a210d7d254e4c038",
      apk_sha256: "6804f6dd5136db0ce3b2dd7d82c0ec56babc519cfa0e39b40d76ba08fb20ee89",
      apk_universal_sha256: "8b5a37f3924635c7797782daec994442bf28f28645b84199b9647c66e44d281f",
      size_mb: 3.2,
      portable_size_mb: 1.36,
      apk_size_mb: 180.23,
      apk_universal_size_mb: 476.44,
      notes_ar: "الإصدار 2.7 الموحد (كمبيوتر + هواتف حديثة + جميع الهواتف والتابلت): إصلاح كامل للوضع الفاتح والداكن والتلقائي، إضافة تبديل اللغة العربية والإنجليزية الفوري (RTL/LTR)، متجر إضافات حي احترافي مثل Edge مدعوم بـ Mozilla Add-ons v5 بأيقونات وتقييمات وبحث وتصنيفات، تفعيل كامل للإضافات داخل GeckoView 136، دعم نوافذ Alert/Confirm/Select ورفع الملفات والأذونات، حجب متتبعات AdBlock، وتحديث سلس للجميع.",
      notes_en: "Space Browser 2.7 Unified Release (Windows PC + Modern Phones + All Phones & Tablets): Full Light/Dark/Auto theme support on Android (including system bars), instant Arabic/English language switching with RTL/LTR flipping, Edge-style live Extensions Store powered by Mozilla Add-ons v5 API (real icons, ratings, categories, live search), complete GeckoView 136 WebExtension lifecycle wiring, JS/file/permission dialogs, active AdBlock filtering, and seamless upgrades."
    },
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
      version: "7.4",
      release_date: "2026-12-22",
      download_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.4/STAR_Player_v7.4_Setup.exe",
      sha256: "8b9b694a406b185c27454119575c392fe8c44b964284e0e7fa52b97edf0fc131",
      size_mb: 63.2,
      notes_ar: "إصدار Star Player 7.4 للكمبيوتر: نظام المزامنة اليومية الذكية (مرة يومياً + استكمال الجلسات غير المكتملة)، لصق بضغطة واحدة في كل الحقول، مدير التصنيفات المحلي، ترتيب 5 أوضاع للمضاف حديثاً، وتحديث صور معالج التثبيت إلى v7.4.",
      notes_en: "Star Player 7.4 for Windows PC: Smart Daily Resync (once per calendar day + resume interrupted sessions), 1-click Paste in every Xtream field, local category bulk delete/restore, 5-mode SQL Recently Added sorting, and refreshed v7.4 installer graphics."
    },
    starAndroid: {
      version: "7.4",
      release_date: "2026-12-22",
      apk_arm64_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.4/STAR_Player_v7.4_arm64.apk",
      sha256_arm64: "bb1e316227faa52e6604c0c1148293d46c13d75bb12625b69f6f703b6d9b2be3",
      size_arm64_mb: 67.2,
      apk_universal_url: "https://github.com/drmohamedmustafa7-svg/drmohamedmustafa7-svg.github.io/releases/download/star-player-v7.4/STAR_Player_v7.4_Universal.apk",
      sha256_universal: "bfda043f7862a804a69379161bc7c3b685b8e6f82d500b29b2b976d54380540b",
      size_universal_mb: 176.3,
      notes_ar: "إصدار Star Player 7.4 للأندرويد والشاشات: نظام المزامنة اليومية الذكية مع استكمال الجلسات، لصق بضغطة واحدة في كل حقول Xtream، حذف/استعادة التصنيفات محلياً، فتح تفاصيل الفيلم والمسلسل كاملة من المضاف حديثاً، ودعم بانر Android TV.",
      notes_en: "Star Player 7.4 for Android & TV: Smart Daily Resync with session resume, 1-click Paste across all Xtream inputs, local category bulk delete/restore, full movie/series detail views from Recently Added, and Android TV banner support."
    }
  };

  let currentLang = localStorage.getItem("dmm_lang") === "en" ? "en" : "ar";
  let manifestsLoaded = false;
  const manifests = {
    pdfPlanet: null,
    space: null,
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
      [
        "space-version", "space-pc-version", "space-apk-version", "space-port-version",
        "mdm-version",
        "star-pc-version", "star-android-version", "star-android-version-all", "star-unified-version"
      ].forEach((id) => setText(id, "—"));
      [
        "space-date", "space-apk-date", "space-port-date",
        "mdm-date",
        "star-pc-date", "star-android-date", "star-android-date-all"
      ].forEach((id) => setText(id, "—"));
      [
        "space-size", "space-apk-size", "space-port-size",
        "mdm-size",
        "star-pc-size", "star-android-size-modern", "star-android-size-all", "star-android-size"
      ].forEach((id) => setText(id, "—"));
      [
        "space-notes", "space-apk-notes", "space-port-notes",
        "mdm-notes",
        "star-pc-notes", "star-android-notes", "star-android-notes-all"
      ].forEach((id) => setText(id, loading));
      return;
    }

    // PDF Planet (100% Offline)
    const pp = manifests.pdfPlanet;
    if (pp) {
      setText("pdf-planet-version", formatSingleVer(pp.version));
      setHref("pp-home-setup", pp.download_url);
      setHref("pp-home-port", pp.portable_url);
      setHref("pp-home-apk", pp.apk_url);
    }

    // Space Browser (PC + Android + Portable)
    const sp = manifests.space || FALLBACK_MANIFESTS.space;
    const spNotes = currentLang === "ar" ? (sp.notes_ar || sp.notes_en || "") : (sp.notes_en || sp.notes_ar || "");
    const spVer = formatSingleVer(sp.version);
    const spDate = sp.release_date || "—";
    setText("space-version", spVer);
    setText("space-pc-version", spVer);
    setText("space-apk-version", spVer);
    setText("space-apk-uni-version", spVer);
    setText("space-port-version", spVer);
    setText("space-date", spDate);
    setText("space-apk-date", spDate);
    setText("space-apk-uni-date", spDate);
    setText("space-port-date", spDate);
    setText("space-size", formatSize(sp.size_mb));
    setText("space-apk-size", formatSize(sp.apk_size_mb));
    setText("space-apk-uni-size", formatSize(sp.apk_universal_size_mb));
    setText("space-port-size", formatSize(sp.portable_size_mb));
    setText("space-notes", spNotes);
    setText("space-apk-notes", currentLang === "ar"
      ? "للهواتف الحديثة (أعلى سرعة وأقل حجم): وضع فاتح/داكن/تلقائي، لغة عربية/إنجليزية (RTL/LTR)، متجر إضافات حي مثل Edge، وتحديث تلقائي مدمج."
      : "Optimized for modern Android phones: Light/Dark/Auto theme, Arabic/English (RTL/LTR), live Edge-style Extensions Store, and built-in auto-updater.");
    setText("space-apk-uni-notes", currentLang === "ar"
      ? "النسخة الشاملة لجميع الهواتف الأخرى والتابلت (كل المعالجات) بنفس المزايا الكاملة ومتجر الإضافات الحي والتحديث التلقائي."
      : "Universal build for all other Android phones & tablets (all architectures) with full live Extensions Store and built-in auto-updater.");
    setText("space-port-notes", currentLang === "ar"
      ? "نفس سرعة وخصوصية نسخة الكمبيوتر في ملف مضغوط يعمل من أي مجلد أو فلاشة بدون تثبيت."
      : "The same speed and privacy as Windows Setup in a zip archive ready to run anywhere without installing.");
    setText("space-hash", `SHA-256: ${sp.sha256 || "—"}`);
    setText("space-apk-hash", `SHA-256: ${sp.apk_sha256 || "—"}`);
    setText("space-apk-uni-hash", `SHA-256: ${sp.apk_universal_sha256 || "—"}`);
    setText("space-port-hash", `SHA-256: ${sp.portable_sha256 || "—"}`);
    setHref("space-primary-btn", sp.download_url || sp.url);
    setHref("space-portable-btn", sp.portable_url);
    setHref("space-apk-btn", sp.apk_url);
    setHref("space-apk-uni-btn", sp.apk_universal_url);

    // Magic Download Manager
    const m = manifests.mdm || FALLBACK_MANIFESTS.mdm;
    setText("mdm-version", formatSingleVer(m.version));
    setText("mdm-date", m.release_date || "—");
    setText("mdm-size", formatSize(m.size_mb));
    setText("mdm-notes", currentLang === "ar" ? (m.notes_ar || m.notes_en || "") : (m.notes_en || m.notes_ar || ""));
    setText("mdm-hash", `SHA-256: ${m.sha256 || "—"}`);
    setHref("mdm-primary-btn", m.url || m.download_url);
    setHref("mdm-lite-btn", m.lite_url);
    setHref("mdm-portable-btn", m.portable_url);

    // Star Player (Unified: PC + Modern Phones + All Phones & TVs)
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
    setText("star-android-size-modern", formatSize(a.size_arm64_mb));
    setText("star-android-size-all", formatSize(a.size_universal_mb));
    setText("star-android-size", formatSize(a.size_arm64_mb || a.size_universal_mb));
    const starAndroidNotes = currentLang === "ar" ? (a.notes_ar || a.notes_en || "") : (a.notes_en || a.notes_ar || "");
    setText("star-android-notes", starAndroidNotes);
    setText("star-android-notes-all", starAndroidNotes);
    const labelModern = currentLang === "ar" ? "الحديثة SHA-256:" : "Modern SHA-256:";
    const labelAll = currentLang === "ar" ? "شاملة SHA-256:" : "All Devices SHA-256:";
    setText("star-android-hash-arm64", `${labelModern} ${a.sha256_arm64 || "—"}`);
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

    const [pdfPlanet, space, mdm, starPc, starAndroid] = await Promise.all([
      fetchManifest("./updates/pdf-planet.json", null),
      fetchManifest("./updates/space-browser.json", FALLBACK_MANIFESTS.space),
      fetchManifest("./updates/mdm.json", FALLBACK_MANIFESTS.mdm),
      fetchManifest("./updates/star-player-pc.json", FALLBACK_MANIFESTS.starPc),
      fetchManifest("./updates/star-studio-android.json", FALLBACK_MANIFESTS.starAndroid)
    ]);
    manifests.pdfPlanet = pdfPlanet;
    manifests.space = space;
    manifests.mdm = mdm;
    manifests.starPc = starPc;
    manifests.starAndroid = starAndroid;
    manifestsLoaded = true;
    renderManifests();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
