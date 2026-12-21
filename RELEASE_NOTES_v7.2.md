# STAR Player v7.2 — Official Release Notes

**Release Tag:** `star-player-v7.2`  
**Previous Version:** `star-player-v7.1`  
**Platforms:** Windows Desktop (x64) & Android (Mobile / Android TV)  
**Upgrade Type:** Seamless in-place update (preserves all playlists, accounts, favorites, settings, and Portable `data\`).

---

## English

### What's New in v7.2

1. **Unified IPTV Synchronization & Change Reports (Android & Desktop)**
   - Consistent delta detection across Movies, Series, Episodes, Live TV, Radio, and Categories using stable IDs (Xtream IDs / channel IDs), never relying solely on names.
   - Detailed post-sync summary breakdown by Playlist and Category showing New Movies, New Series, New Episodes, New Live/Radio channels, New Categories, Updated items, and Removed items.
   - The Sync Summary Report and Recently Added section share the exact same detection source.

2. **Persistent NEW / REVIEWED Tracking & Indicators**
   - Cumulative tracking across syncs: unreviewed items from previous syncs remain `NEW` until explicitly reviewed.
   - Distinguishes genuinely new Categories from existing Categories that received new items.
   - Mark individual item or all displayed items as Reviewed without ever deleting media content.
   - Consistent emerald-green `NEW` dot/badge on Playlists, Categories, Movies, Series, and Episodes across all display modes (`Grid`, `List`, `Cinema`, `Panorama`/`Large`, `Small`, `Tiny`).

3. **Dedicated Recently Added Section (Android & Desktop)**
   - Collects newly discovered content from all playlists using indexed database queries and lazy image loading.
   - Desktop dynamically shows type filter chips for **Channels (Live TV), Movies, Series, Episodes, and Radio** based on what was actually added (with live counts), plus fixed popup filter dropdown stability and anchoring.
   - Combined filters: Content Type × Status (`NEW` / `REVIEWED` / `ALL`) × Playlist × Category.
   - Sorting by actual discovery timestamp (`Newest First` / `Oldest First`).

4. **Selective IPTV / Xtream TXT Export (Android & Desktop)**
   - Checkbox selection dialog listing all saved accounts (Profile Name + Server URL; passwords stay hidden).
   - Includes `Select All`, `Deselect All`, selected count, `Cancel`, and `Export Selected`.
   - Preserves existing TXT format, ordering, and re-import compatibility without modifying saved accounts.

5. **IPTV Playlist Sorting & Expiry Date Management (Android & Desktop)**
   - Sort accounts by Name (`A–Z` / `Z–A`), Expiry Date (`Expiring Soonest` / `Expiring Latest`), Date Added (`Newest First` / `Oldest First`), or `My Order`.
   - Displays real Xtream expiry dates with readable remaining time (`30 days remaining`, `7 days remaining`, `1 day remaining`, `Expired`, or `Unknown`).
   - Unknown expiry dates always sort last; expired accounts are preserved and never auto-deleted.
   - Uses true local creation timestamp (`created_at_ms`), persisted across restarts.

6. **Android Video Player Orientation Behavior**
   - Automatically resets display mode to `Fit` (and resets zoom/pan) only when orientation genuinely transitions between Portrait and Landscape — without interrupting playback, audio, or position.
   - `Fill` remains available manually; `Auto Rotate` continues working normally.

7. **Android Radio Menu Positioning & Unified Favorite Star**
   - Radio station three-dot options menu moved from top logo area to the bottom area beside the station name.
   - Unified Favorite star standardized to the **physical top-left corner** across Movies, Series, Live TV, and Radio on both Desktop and Android (non-mirrored in Arabic RTL) across all display modes.

8. **Simplified Clean Production Packaging**
   - Removed legacy Share/Final/experimental preset variants and all hardcoded private Xtream accounts.
   - Exactly **4 clean production artifacts** with identical signing certificates (Android) and upgrade `AppId` (Windows).

### Release Assets

| Asset | Platform | Size | SHA-256 |
| --- | --- | --- | --- |
| `STAR_Player_v7.2_arm64.apk` | Android 64-bit (recommended) | 67.11 MB (70,369,945 bytes) | `290e82b9230daaae7f065d0b6d93c91a4229fbe932d1395d0ab027e22fa08541` |
| `STAR_Player_v7.2_Universal.apk` | Android Universal (`arm64-v8a`, `armeabi-v7a`, `x86_64`) | 176.17 MB (184,729,468 bytes) | `4eace809097891ec8b4da5a9ae9523363369c90923457dccc39b083c8806d2d5` |
| `STAR_Player_v7.2_Setup.exe` | Windows x64 Installer | 63.18 MB (66,252,018 bytes) | `a66e3b42a23fe21e282244ca9443a4bcfc93936e6a3994a26d5d999fa49acd5c` |
| `STAR_Player_v7.2_Portable.zip` | Windows x64 Portable | 74.38 MB (77,990,641 bytes) | `aae415b54e8b139e8e481716ec7bcfce2e6ec4c01cf5b20d185bed67b6e85a8e` |

---

## العربية

### الجديد في الإصدار STAR Player v7.2

1. **توحيد مزامنة IPTV وتقارير التغييرات (أندرويد وكمبيوتر)**
   - اكتشاف موحّد ودقيق للمحتوى الجديد والمحدّث والمحذوف في الأفلام والمسلسلات والحلقات والبث المباشر والراديو والتصنيفات باستخدام معرّفات ثابتة.
   - عرض تقرير واضح بعد كل مزامنة مقسّم حسب القائمة والتصنيف، ومرتبط بنفس مصدر بيانات قسم **المضاف حديثاً**.

2. **تتبع مستمر للمحتوى الجديد (جديد / تمت المراجعة) ومؤشرات خضراء**
   - الاحتفاظ بجميع العناصر غير المراجعة تراكمياً عبر المزامنات المتتالية حتى يراجعها المستخدم.
   - التمييز بين التصنيف الجديد فعلياً والتصنيف الموجود الذي أُضيف إليه محتوى جديد.
   - إمكانية تعليم عنصر واحد أو جميع العناصر المعروضة كمُراجعة دون حذف أي محتوى.
   - شارة/نقطة خضراء موحدة في كل أوضاع العرض بدون تداخل أو تشويه للصور.

3. **قسم المضاف حديثاً (Recently Added)**
   - يجمع الأفلام والمسلسلات والحلقات الجديدة من كل القوائم باستعلامات قاعدة بيانات سريعة وتحميل كسول للصور.
   - فلاتر مجمّعة حسب النوع، الحالة، القائمة، والتصنيف، مع ترتيب بالأحدث أو الأقدم اكتشافاً.

4. **التصدير الانتقائي لحسابات IPTV / Xtream إلى ملف TXT**
   - اختيار أي مجموعة محددة من الحسابات عبر مربعات اختيار مع إخفاء كلمات المرور.
   - يتضمن: تحديد الكل، إلغاء التحديد، عدّاد المختار، إلغاء، وتصدير المختار بنفس صيغة TXT المتوافقة مع إعادة الاستيراد.

5. **ترتيب القوائم وإدارة تواريخ الانتهاء**
   - ترتيب حسب الاسم (أ–ي / ي–أ)، تاريخ الانتهاء (الأقرب / الأبعد)، تاريخ الإضافة (الأحدث / الأقدم)، أو الترتيب اليدوي.
   - عرض المدة المتبقية بشكل واضح (`Unknown` يظهر دائماً في النهاية، والحسابات المنتهية لا تُحذف تلقائياً).

6. **تحسين سلوك مشغل الفيديو في أندرويد عند تدوير الشاشة**
   - إعادة وضع العرض إلى `Fit` تلقائياً فقط عند تغيّر الاتجاه فعلياً بين عمودي وأفقي بدون تقطيع أو إعادة تشغيل للفيديو أو الصوت.

7. **موضع قائمة الراديو وتوحيد نجمة المفضلة**
   - نقل زر الثلاث نقاط في قنوات الراديو بأندرويد إلى الأسفل بجانب اسم القناة.
   - توحيد نجمة المفضلة في **الزاوية العلوية اليسرى** في القنوات والراديو والأفلام والمسلسلات على المنصتين وفي كل أوضاع العرض.

8. **تبسيط الإصدارات إلى 4 ملفات إنتاج نظيفة**
   - إزالة نسخ Share/Final والتجارب السابقة وأي حسابات مدمجة، مع الحفاظ الكامل على بيانات المستخدم والترقية السلسة من الإصدار `v7.1` إلى `v7.2`.
