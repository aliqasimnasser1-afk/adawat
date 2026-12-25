// يولّد index.html وصفحات الأدوات وsitemap.xml من السجل js/tools.js
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { TOOLS, CATEGORIES } from '../js/tools.js';
import { normalize, plural } from '../js/format.js';

const SITE = 'https://aliqasimnasser1-afk.github.io/adawat/';
const REPO = 'https://github.com/aliqasimnasser1-afk/adawat';
const root = new URL('../', import.meta.url);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const count = (n) => plural(n, ['أداة', 'أداتان', 'أدوات', 'أداة']);
const shelves = CATEGORIES.map((c) => ({ ...c, tools: TOOLS.filter((t) => t.cat === c.id) })).filter((c) => c.tools.length);

// حجم الرمز حسب عدد حروفه حتى يبقى داخل البطاقة
const size = (mark) => { const n = mark.replace(/[\u064B-\u0652\s]/g, '').length; return n <= 3 ? '' : n <= 4 ? ' mid' : ' long'; };
const plate = (t) => `<span class="plate ${t.cat}${size(t.mark)}" aria-hidden="true"><bdi>${esc(t.mark)}</bdi></span>`;
const card = (t, href) => `<a class="card" href="${href}">${plate(t)}<span class="about"><strong>${t.name}</strong><span class="desc">${t.desc}</span></span></a>`;

const head = ({ title, desc, url, base }) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="theme-color" content="#1d3fbb" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#182b87" media="(prefers-color-scheme: dark)">
  <meta name="color-scheme" content="light dark">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="أدوات">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${SITE}assets/og.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${base}assets/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png">
  <link rel="manifest" href="${base}manifest.webmanifest">
  <link rel="preload" href="${base}fonts/readex-pro-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${base}fonts/lalezar-arabic-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}css/site.css">
  <script>try { const t = localStorage.getItem('adawat-theme'); if (t) document.documentElement.dataset.theme = t; } catch {}</script>
</head>`;
const svg = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const top = (base, current) => `<a class="skip" href="#main">انتقل إلى المحتوى</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="${base || './'}"><img src="${base}assets/icon.svg" width="40" height="40" alt=""><span>أدوات</span></a>
    <nav class="sections" aria-label="الأقسام"><ul>${shelves.map((c) => `<li><a href="${base}#${c.id}"${c.id === current ? ' aria-current="true"' : ''}>${c.name}</a></li>`).join('')}</ul></nav>
    <div class="top-acts">
      <a class="round" href="${base}#q" data-search-link aria-label="ابحث عن أداة">${svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>')}</a>
      <button class="round" id="theme" type="button" hidden>${svg('<path class="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g>')}</button>
    </div>
  </div>
</header>`;
const foot = (base) => `<footer class="foot">
  <div class="foot-in">
    <div class="foot-brand">
      <a class="brand" href="${base || './'}"><img src="${base}assets/icon.svg" width="48" height="48" alt=""><span>أدوات</span></a>
      <p>كل الأدوات تعمل داخل متصفحك، وملفاتك لا تُرفع إلى أي مكان.</p>
    </div>
    <nav aria-labelledby="foot-sections"><h2 id="foot-sections">الأقسام</h2><ul class="two">${shelves.map((c) => `<li><a href="${base}#${c.id}">${c.name}</a></li>`).join('')}</ul></nav>
    <nav aria-labelledby="foot-project"><h2 id="foot-project">المشروع</h2><ul>
      <li><a href="${REPO}">الكود على GitHub</a></li>
      <li><a href="${REPO}/issues/new">اقترح أداة أو بلّغ عن خطأ</a></li>
      <li><a href="${REPO}/blob/main/LICENSE">رخصة MIT المفتوحة</a></li>
    </ul></nav>
  </div>
</footer>`;

const toolPage = (t) => {
  const cat = shelves.find((c) => c.id === t.cat);
  const at = cat.tools.indexOf(t);
  const near = [...cat.tools.slice(at + 1), ...cat.tools.slice(0, at)].slice(0, 6); // التي بعدها في القسم ثم من أوله
  return `${head({ title: `${t.name} | أدوات`, desc: t.desc, url: `${SITE}tools/${t.slug}/`, base: '../../' })}
<body class="tool" data-tool="${t.slug}">
${top('../../', t.cat)}
<main id="main">
  <div class="tool-head">
    ${plate(t)}
    <div>
      <h1>${t.name}</h1>
      <p>${t.desc}</p>
    </div>
  </div>
  <section id="work" class="work" aria-label="${t.name}">
    <noscript><p class="message error">فعّل JavaScript في المتصفح لتشغيل الأداة.</p></noscript>
  </section>
${near.length ? `  <section class="near" aria-labelledby="near-title">
    <h2 id="near-title">أدوات من قسم ${cat.name}</h2>
    <ul class="cards">
${near.map((n) => `      <li>${card(n, `../${n.slug}/`)}</li>`).join('\n')}
    </ul>
  </section>
` : ''}</main>
${foot('../../')}
<script type="module" src="../../js/page.js"></script>
</body>
</html>
`;
};

const SPANNER = 'M23 9.4A15.5 15.5 0 0 0 26 36.3V52a6 6 0 0 0 12 0V36.3A15.5 15.5 0 0 0 41 9.4V22l-4.5 6h-9L23 22z';
const home = () => {
  const desc = 'أدوات عربية مجانية للنصوص والحسابات والتواريخ والصور وملفات PDF، تعمل داخل المتصفح بدون رفع ملفاتك.';
  return `${head({ title: 'أدوات | أدوات عربية مجانية تعمل داخل متصفحك', desc, url: SITE, base: './' })}
<body class="home">
${top('')}
<main id="main">
  <div class="hero">
    <div class="hero-in">
      <div class="hero-text">
        <h1>${count(TOOLS.length)} عربية تعمل داخل متصفحك</h1>
        <p>للنصوص والحسابات والتواريخ والصور وملفات PDF. كلها مجانية وبدون تسجيل، ولا تُرفع ملفاتك إلى أي مكان.</p>
        <form role="search">
          <label class="sr" for="q">ابحث عن أداة</label>
          <input id="q" type="search" placeholder="ابحث: ضغط صورة، هجري، ضريبة" autocomplete="off" enterkeyhint="search">
        </form>
      </div>
      <svg class="hero-art" viewBox="10 0 44 62" aria-hidden="true">
        <path d="${SPANNER}" class="place"/><path d="${SPANNER}" class="place-in"/>
        <g class="hang"><path d="${SPANNER}" fill="#ffc83d"/><path d="M18.4 11.5Q18.4 12.8 17.5 15.4Q16.7 18 16.1 18.8Q13.1 19 8.8 19.8Q4.5 20.6 1 21.5Q0.6 20.9 0.3 19.4Q0 17.9 0 16.6Q0 15.6 0.2 15.2Q2.1 14.2 4.3 13.5Q1.9 11.2 1.9 8.2Q1.9 6.2 3.2 4.3Q4.5 2.3 6.5 1.2Q8.5 0 10.4 0Q11.8 0 12.8 0.6Q13.9 1.2 14.5 2.3Q15.1 3.4 15.1 4.7Q15.1 6.6 14.2 8Q12.5 7.3 10.9 7.3Q9.5 7.3 8.6 7.8Q7.8 8.3 7.7 9.1Q7.6 9.7 8 10.5Q8.3 11.3 8.9 12.2Q14 11 18.1 11Z" transform="translate(25.01 4.6) scale(.76)" fill="#fff"/><circle cx="32" cy="51.5" r="2.3" fill="var(--board)"/></g>
      </svg>
    </div>
  </div>
  <div class="shelves">
${shelves.map((c) => `  <section class="shelf" id="${c.id}">
    <div class="shelf-head"><h2>${c.name}</h2><p>${count(c.tools.length)}</p></div>
    <ul class="cards">
${c.tools.map((t) => `      <li data-search="${esc(normalize(`${t.name} ${t.desc} ${t.keys} ${c.name}`))}">${card(t, `tools/${t.slug}/`)}</li>`).join('\n')}
    </ul>
  </section>`).join('\n')}
    <p id="empty" class="empty" role="status" hidden>لا توجد أداة بهذا الاسم. جرّب كلمة أقصر مثل «صورة» أو «تاريخ».</p>
  </div>
</main>
${foot('')}
<script type="module" src="js/home.js"></script>
</body>
</html>
`;
};

export const pages = () => ({
  'index.html': home(),
  ...Object.fromEntries(TOOLS.map((t) => [`tools/${t.slug}/index.html`, toolPage(t)])),
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...TOOLS.map((t) => `tools/${t.slug}/`)].map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
});

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [path, html] of Object.entries(pages())) {
    const url = new URL(path, root);
    await mkdir(new URL('./', url), { recursive: true });
    if ((await readFile(url, 'utf8').catch(() => '')) !== html) await writeFile(url, html);
  }
  console.log(`تم: ${TOOLS.length} أداة`);
}
