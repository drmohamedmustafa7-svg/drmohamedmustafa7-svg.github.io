# دليل النشر والتحديث على GitHub لحساب DMM

هذا الدليل يشرح خطوة بخطوة كيفية نشر موقع التحميل الرسمي على حسابك **`drmohamedmustafa7-svg`** بدون رفع الكود المصدري لبرامجك، وكيفية إصدار أي تحديث جديد مستقبلاً في دقيقتين ليظهر تلقائياً في الموقع وداخل البرامج عند كل المستخدمين.

---

## أولاً: الإعداد لأول مرة (مرة واحدة فقط)

### 1. إنشاء المستودع (Repository) على GitHub
1. افتح حسابك: `https://github.com/drmohamedmustafa7-svg`
2. اضغط زر **`+`** ثم **New repository**.
3. في خانة **Repository name** اكتب بالضبط:
   ```text
   drmohamedmustafa7-svg.github.io
   ```
4. اجعل المستودع **Public** (عام — لأن صفحات GitHub المجانية والروابط المباشرة للتحميل تحتاج أن يكون عاماً، والمستودع سيحتوي فقط على صفحة الويب وملفات التثبيت النهائية، **بدون الكود المصدري**).
5. اضغط **Create repository**.

### 2. رفع ملفات الموقع
1. داخل المستودع الجديد اضغط **uploading an existing file**.
2. افتح مجلد `DMM_GitHub_Site` وحدد محتوياته بالكامل (`.nojekyll`، `index.html`، `style.css`، `app.js`، ومجلدات `assets` و `updates` و `tools` — **بدون** رفع ملف الدليل هذا لو تحب، أو ارفعه عادي) واسحبهم للمتصفح.
3. تأكد من ظهور ملف `.nojekyll` وملفات `updates/*.json` ثم اضغط **Commit changes**.

### 3. تفعيل الموقع (GitHub Pages)
1. من أعلى صفحة المستودع افتح **Settings** ثم من القائمة اليسرى اختر **Pages**.
2. تحت **Build and deployment** -> **Source** اختر **Deploy from a branch**.
3. اختر الفرع **`main`** والمجلد **`/ (root)`** ثم اضغط **Save**.
4. خلال دقيقة إلى دقيقتين سيصبح موقعك متاحاً على الرابط:
   `https://drmohamedmustafa7-svg.github.io/`

### 4. رفع برامجك الحالية (GitHub Releases)
من الصفحة الرئيسية للمستودع على GitHub، اضغط **Releases** (على اليمين) -> **Create a new release** وأنشئ 3 إصدارات من مجلد `DMM_GitHub_Releases_To_Upload`:

1. **الإصدار الأول (Magic Download Manager 10.2):**
   - **Tag version:** `mdm-v10.2.0`
   - **Release title:** `Magic Download Manager v10.2.0`
   - اسحب الملفات من مجلد `1_mdm-v10.2.0\` إلى مربع الملفات ثم اضغط **Publish release**.

2. **الإصدار الثاني (STAR Player 4.0 Pure):**
   - **Tag version:** `star-player-v4.0`
   - **Release title:** `STAR Player 4.0 Pure`
   - اسحب `STAR_Player_4.0_Pure_Setup.exe` من مجلد `2_star-player-v4.0\` ثم اضغط **Publish release**.

3. **الإصدار الثالث (STAR Studio 7.0 Pure Android):**
   - **Tag version:** `star-studio-v7.0`
   - **Release title:** `STAR Studio 7.0 Pure (Android)`
   - اسحب ملفي الـ APK من مجلد `3_star-studio-v7.0\` ثم اضغط **Publish release**.

---

## ثانياً: كيف تصدر تحديثاً جديداً في المستقبل (في دقيقتين!)

لنفترض أنك أصدرت نسخة جديدة مثلاً `STAR Player 4.1` أو `STAR Studio 7.1` أو `Magic Download Manager 10.3`:

1. **ارفـع الملف الجديد كـ Release جديد على GitHub:**
   - افتح **Releases** -> **Draft a new release**.
   - اكتب Tag جديد مثل `star-player-v4.1` (أو `mdm-v10.3.0` أو `star-studio-v7.1`).
   - ارفع ملف الـ `Setup.exe` أو الـ `.apk` الجديد واضغط **Publish release**.

2. **حدّث ملف الـ JSON الخاص بالبرنامج:**
   - شغّل أداة التوليد التلقائي من PowerShell في مجلد `DMM_GitHub_Site`:
     ```powershell
     # مثال لتحديث STAR Player:
     .\tools\generate_update_json.ps1 -App star-player-pc -Version "4.1.0" -Tag "star-player-v4.1" -FilePath "مسار\STAR_Player_4.1_Pure_Setup.exe" -NotesAr "إضافات وتحسينات جديدة" -NotesEn "New features and fixes"
     ```
     أو لـ Magic Download Manager:
     ```powershell
     .\tools\generate_update_json.ps1 -App mdm -Version "10.3.0" -Tag "mdm-v10.3.0" -FilePath "مسار\MagicDownloadManager-v10.3-Cpp-Setup.exe"
     ```
     أو لـ STAR Studio Android:
     ```powershell
     .\tools\generate_update_json.ps1 -App star-studio-android -Version "7.1" -Tag "star-studio-v7.1" -FilePath "مسار\STAR_Studio_v7.1_Pure_arm64.apk" -UniversalPath "مسار\STAR_Studio_v7.1_Pure_Universal.apk"
     ```
   - ارفع ملف الـ JSON المحدّث داخل مجلد `updates/` في المستودع على GitHub (Edit / Upload file -> Commit changes).

3. **النتيجة الفورية:**
   - صفحة الموقع تتحدث تلقائياً برقم النسخة الجديدة وروابطها.
   - كل مستخدم يفتح البرنامج على جهازه يظهر له التحديث فوراً ويتمكن من تحميله وتثبيته بضغطة زر!

> **ملاحظة مهمة للأندرويد والكمبيوتر:**
> عند بناء نسخة مستقبلية من أي برنامج لا تنسَ رفع رقم الإصدار في كود البرنامج (`APP_VERSION` في MDM، أو رقم النسخة في `SecondaryDialogs.cpp` / `PlayerWindow.cpp` في STAR Player، أو `versionName` في `app/build.gradle.kts` في STAR Studio) حتى يعرف البرنامج أنه أصبح على النسخة الجديدة ولا يطلب التحديث مرة أخرى!
