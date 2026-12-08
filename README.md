# Baron Palace — Royal Edition v2

افتح `index.html` في المتصفح. يُفضّل تشغيله عبر خادم (أو رفعه على استضافة) حتى يعمل تأثير الإضاءة الحيّة على الشعار؛ عند الفتح المباشر كملف يظهر الشعار المجسّم بدونها.

## أبرز ما في هذه النسخة
- **بوابة القصر:** صورة باب حقيقية؛ المصراعان مقصوصان وينفتحان بالـ 3D عند الدخول وعند كل انتقال بين الصفحات، مع ضوء داخلي وحركة كاميرا تعبر الباب.
- **ذهب حيّ (WebGL):** شعار البارون يُعاد إضاءته لحظيًا مع حركة الماوس (وتلقائيًا على الجوال) فيلمع الذهب كمعدن حقيقي.
- شعار مجسّم بعمق طبقات، غبار ذهبي، إمالة ثلاثية الأبعاد، ظهور تدريجي للنصوص، ونص بلون ورق الذهب.
- الرئيسية شاشة واحدة ثابتة بدون تمرير؛ وعلى الكمبيوتر يتّسع القسم الذي يمرّ عليه المؤشر.
- جوال: شريط تنقل سفلي، رئيسية بنصفين في شاشة واحدة، بطاقات تُسحب أفقيًا.
- عربي / English / עברית، وضع فاتح/غامق، واحترام "تقليل الحركة".

## الملفات
- `index.html`, `styles.css`, `script.js`
- `assets/frame-wide.webp` واجهة القصر العريضة (الأعمدة والفوانيس والدرج) بفتحة باب شفافة يظهر منها الموقع
- `assets/door-l.webp`, `assets/door-r.webp` مصراعا الباب بخلفية شفافة
- `assets/baron-emblem-640.webp` الشعار

## قبل النشر الرسمي
تأكد من حقوق استخدام صورة الباب. بيانات الاتصال والغرف والمنيو بحاجة لتأكيد الإدارة، ونصوص البطاقات تحتاج مراجعة.

## Before going live (new)
1. **Your domain:** run `python3 tools/set-domain.py yourdomain.com` once. It fills the share/SEO tags, writes `sitemap.xml` and `robots.txt`, and creates `404.html`.
2. **Clean page URLs** (`/hotel`, `/restaurant` …) work out of the box on Netlify / Cloudflare Pages (`_redirects`), Vercel (`vercel.json`), Apache/cPanel (`.htaccess`) and GitHub Pages (`404.html`). Inside previews and local files the site falls back to `#hotel` links automatically.
3. **FAQ, privacy policy, stay offers and the photo tour** are plain text in `site-more.js` — edit them there in all three languages. The FAQ fills check-in/out and opening hours from `site.js` automatically.
4. **Visit statistics (optional):** create a site on plausible.io and put your domain in `analytics` in `site.js`.
