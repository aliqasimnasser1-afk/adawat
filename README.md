<div dir="rtl" align="center">

<img src="assets/icon.svg" width="84" alt="">

# أدوات

**أدوات عربية مجانية تعمل داخل متصفحك.**

[**افتح الموقع**](https://aliqasimnasser1-afk.github.io/adawat/)

<img src="docs/screenshot.png" width="820" alt="الصفحة الرئيسية وفيها الأدوات معلقة على لوحة عدة زرقاء">

</div>

<div dir="rtl">

أدوات للنصوص والحسابات والتواريخ والصور وملفات PDF. كل العمليات تتم على جهازك، فلا تُرفع ملفاتك ولا تحتاج إلى حساب.

## المميزات

- **خصوصية:** لا يوجد خادم يستقبل الملفات، ولا إعلانات ولا تتبع
- **عربي أولًا:** واجهة من اليمين لليسار، وتقبل الأرقام ١٢٣ و123
- **دقة محلية:** تقويم أم القرى، وضريبة القيمة المضافة، وتفقيط المبالغ بالعملات العربية
- **خفيف:** بدون إطار عمل، والمكتبات الكبيرة تُحمّل عند الحاجة فقط
- يعمل على الجوال والكمبيوتر، بوضع نهاري وليلي

## التشغيل

يحتاج إلى Node.js 22 أو أحدث للبناء والاختبارات، ولا توجد حزم تُثبّت.

</div>

```bash
git clone https://github.com/aliqasimnasser1-afk/adawat.git
cd adawat
npm test
npm run dev      # http://localhost:8000
```

<div dir="rtl">

## إضافة أداة جديدة

1. أضف سطرًا في `js/tools.js`
2. أنشئ `tools/<slug>/logic.js` للحسابات و`tools/<slug>/tool.js` للواجهة
3. أضف اختبارًا في `tests/<slug>.test.js`
4. شغّل `npm run build` لتوليد الصفحات ثم `npm test`

## تنظيم المشروع

| المسار | المحتوى |
|---|---|
| `js/tools.js` | سجل الأدوات والأقسام |
| `js/ui.js` | عناصر الواجهة المشتركة |
| `tools/` | كل أداة في مجلدها |
| `scripts/build.mjs` | توليد الصفحات وخريطة الموقع |
| `tests/` | اختبارات الحسابات |
| `vendor/`، `fonts/` | مكتبات وخطوط مفتوحة المصدر مع رخصها |

## الرخصة

الكود متاح برخصة [MIT](LICENSE). المكتبات والخطوط في `vendor/` و`fonts/` لها رخصها الخاصة.

</div>

---

**English:** Adawat ("tools") is a collection of free Arabic utilities for text, calculations, dates, images and PDFs. Everything runs in the browser, so files are never uploaded. Plain HTML, CSS and JavaScript, with tests on Node's built-in runner.

Built with [pdf-lib](https://github.com/Hopding/pdf-lib), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), [Readex Pro](https://github.com/ThomasJockin/readexpro) and [Lalezar](https://github.com/BornaIz/Lalezar).
