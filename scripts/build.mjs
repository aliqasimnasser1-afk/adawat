// يولّد index.html وصفحات الأدوات وsitemap.xml من السجل js/tools.js
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { TOOLS, CATEGORIES } from '../js/tools.js';
import { normalize } from '../js/format.js';

const SITE = 'https://aliqasimnasser1-afk.github.io/adawat/';
const REPO = 'https://github.com/aliqasimnasser1-afk/adawat';
const root = new URL('../', import.meta.url);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const head = ({ title, desc, url, base }) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="theme-color" content="#1d3fbb">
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
  <link rel="preload" href="${base}fonts/readex-pro-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${base}fonts/lalezar-arabic-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}css/site.css">
</head>`;
const foot = `<footer class="foot">
  <p>كل الأدوات تعمل داخل متصفحك، وملفاتك لا تُرفع إلى أي مكان.</p>
  <p><a href="${REPO}">الكود على GitHub</a></p>
</footer>`;

const toolPage = (t) => {
  const cat = CATEGORIES.find((c) => c.id === t.cat);
  return `${head({ title: `${t.name} | أدوات`, desc: t.desc, url: `${SITE}tools/${t.slug}/`, base: '../../' })}
<body class="tool" data-tool="${t.slug}">
<header class="bar">
  <a class="brand" href="../../">أدوات</a>
  <nav aria-label="مسار الصفحة"><a href="../../#${cat.id}">${cat.name}</a></nav>
</header>
<main>
  <div class="tool-head">
    <span class="tag-mark ${t.cat}" aria-hidden="true"><bdi>${esc(t.mark)}</bdi></span>
    <div>
      <h1>${t.name}</h1>
      <p>${t.desc}</p>
    </div>
  </div>
  <section id="work" class="work" aria-label="${t.name}">
    <noscript><p class="message error">فعّل JavaScript في المتصفح لتشغيل الأداة.</p></noscript>
  </section>
  <aside id="near" class="near"></aside>
</main>
${foot}
<script type="module" src="../../js/page.js"></script>
</body>
</html>
`;
};

const home = () => {
  const desc = 'أدوات عربية مجانية للنصوص والحسابات والتواريخ والصور وملفات PDF، تعمل داخل المتصفح بدون رفع ملفاتك.';
  const shelves = CATEGORIES.map((c) => ({ ...c, tools: TOOLS.filter((t) => t.cat === c.id) })).filter((c) => c.tools.length);
  return `${head({ title: 'أدوات | أدوات عربية مجانية تعمل داخل متصفحك', desc, url: SITE, base: './' })}
<body class="home">
<main class="board">
  <header class="hero">
    <h1>أدوات</h1>
    <p>للنصوص والحسابات والتواريخ والصور وملفات PDF. كلها مجانية وتعمل داخل متصفحك، فلا تُرفع ملفاتك إلى أي مكان.</p>
    <form role="search">
      <label class="sr" for="q">ابحث عن أداة</label>
      <input id="q" type="search" placeholder="ابحث: ضغط صورة، هجري، ضريبة" autocomplete="off">
    </form>
    <nav aria-label="الأقسام"><ul class="jump">${shelves.map((c) => `<li><a href="#${c.id}">${c.name}</a></li>`).join('')}</ul></nav>
  </header>
${shelves.map((c) => `  <section class="shelf" id="${c.id}">
    <h2>${c.name}</h2>
    <ul>
${c.tools.map((t) => `      <li data-search="${esc(normalize(`${t.name} ${t.desc} ${t.keys} ${c.name}`))}"><a class="tag ${t.cat}" href="tools/${t.slug}/"><span class="mark" aria-hidden="true"><bdi>${esc(t.mark)}</bdi></span><strong>${t.name}</strong><span class="desc">${t.desc}</span></a></li>`).join('\n')}
    </ul>
  </section>`).join('\n')}
  <p id="empty" class="empty" hidden>لا توجد أداة بهذا الاسم. جرّب كلمة أقصر مثل «صورة» أو «تاريخ».</p>
</main>
${foot}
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
