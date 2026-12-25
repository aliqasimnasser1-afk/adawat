// يولّد الصفحات العربية والإنجليزية وsitemap.xml من السجل js/tools.js
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { TOOLS, CATEGORIES } from '../js/tools.js';
import { normalize, plural } from '../js/format.js';

const SITE = 'https://adawat-tools.vercel.app/';
const REPO = 'https://github.com/aliqasimnasser1-afk/adawat';
const root = new URL('../', import.meta.url);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// نصوص الصفحات الثابتة بكل لغة. نصوص الأدوات نفسها في js/en.js
const LANGS = {
  ar: {
    code: 'ar', dir: 'rtl', home: '', brand: 'أدوات', other: 'English', otherCode: 'en',
    count: (n) => plural(n, ['أداة', 'أداتان', 'أدوات', 'أداة']),
    title: 'أدوات | أدوات عربية مجانية تعمل داخل متصفحك',
    desc: 'أدوات عربية مجانية للنصوص والحسابات والتواريخ والصور وملفات PDF، تعمل داخل المتصفح بدون رفع ملفاتك.',
    h1: (n) => `${n} عربية تعمل داخل متصفحك`,
    lead: 'للنصوص والحسابات والتواريخ والصور وملفات PDF. كلها مجانية وبدون تسجيل، ولا تُرفع ملفاتك إلى أي مكان.',
    search: 'ابحث عن أداة', hint: 'ابحث: ضغط صورة، هجري، ضريبة',
    empty: 'لا توجد أداة بهذا الاسم. جرّب كلمة أقصر مثل «صورة» أو «تاريخ».',
    skip: 'انتقل إلى المحتوى', sections: 'الأقسام', privacy: 'كل الأدوات تعمل داخل متصفحك، وملفاتك لا تُرفع إلى أي مكان.',
    project: 'المشروع', code_: 'الكود على GitHub', issue: 'اقترح أداة أو بلّغ عن خطأ', license: 'رخصة MIT المفتوحة',
    noscript: 'فعّل JavaScript في المتصفح لتشغيل الأداة.', near: (c) => `أدوات من قسم ${c}`,
  },
  en: {
    code: 'en', dir: 'ltr', home: 'en/', brand: 'Adawat', other: 'العربية', otherCode: 'ar',
    count: (n) => `${n} tools`,
    title: 'Adawat | Free tools that run in your browser',
    desc: 'Free tools for text, maths, dates, images and PDF files. They run in your browser and never upload your files.',
    h1: (n) => `${n} that run in your browser`,
    lead: 'For text, maths, dates, images and PDF files. All free, with no sign-up, and your files are never uploaded.',
    search: 'Search for a tool', hint: 'Try: compress image, hijri, VAT',
    empty: 'No tool has that name. Try a shorter word such as “image” or “date”.',
    skip: 'Skip to content', sections: 'Sections', privacy: 'Every tool runs in your browser, and your files are never uploaded.',
    project: 'Project', code_: 'Code on GitHub', issue: 'Suggest a tool or report a problem', license: 'Open MIT licence',
    noscript: 'Turn on JavaScript in your browser to use this tool.', near: (c) => `More in ${c}`,
  },
};
/** الاسم والوصف وكلمات البحث باللغة المطلوبة */
const say = (x, L) => (L.code === 'en' ? x.en : x);
const shelves = CATEGORIES.map((c) => ({ ...c, tools: TOOLS.filter((x) => x.cat === c.id) })).filter((c) => c.tools.length);

const icon = (name, base) => `<svg class="ic ic-${name}" aria-hidden="true"><use href="${base}assets/icons.svg#${name}"/></svg>`;
const plate = (x, base, cat = x.cat) => `<span class="plate ${cat}">${icon(x.icon, base)}</span>`;
const card = (x, href, base, L) => `<a class="card" href="${href}">${plate(x, base)}<span class="about"><strong>${say(x, L).name}</strong><span class="desc">${say(x, L).desc}</span></span></a>`;

const head = (L, { title, desc, path, base }) => `<!doctype html>
<html lang="${L.code}" dir="${L.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${SITE}${L.home}${path}">
  <link rel="alternate" hreflang="ar" href="${SITE}${path}">
  <link rel="alternate" hreflang="en" href="${SITE}en/${path}">
  <link rel="alternate" hreflang="x-default" href="${SITE}${path}">
  <meta name="theme-color" content="#1d3fbb" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#182b87" media="(prefers-color-scheme: dark)">
  <meta name="color-scheme" content="light dark">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${L.brand}">
  <meta property="og:url" content="${SITE}${L.home}${path}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${SITE}assets/og${L.code === 'en' ? '-en' : ''}.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${base}assets/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png">
  <link rel="manifest" href="${base}${L.home}manifest.webmanifest">
  <link rel="preload" href="${base}fonts/readex-pro-${L.code === 'en' ? 'latin' : 'arabic'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${base}fonts/lalezar-${L.code === 'en' ? 'latin' : 'arabic'}-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}css/site.css">
  <script>if (location.hostname.endsWith('.github.io')) location.replace('${SITE}' + location.pathname.replace(/^\\/adawat\\//, '') + location.search + location.hash);</script>
  <script>try { const t = localStorage.getItem('adawat-theme'); if (t) document.documentElement.dataset.theme = t; } catch {}</script>
</head>`;

/** base يرجع إلى جذر الموقع، وhome إلى الصفحة الرئيسية بنفس اللغة */
const top = (L, { base, home, path, current }) => `<a class="skip" href="#main">${L.skip}</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="${home || './'}"><img src="${base}assets/icon.svg" width="40" height="40" alt=""><span>${L.brand}</span></a>
    <nav class="sections" aria-label="${L.sections}"><ul>${shelves.map((c) => `<li><a href="${home}#${c.id}"${c.id === current ? ' aria-current="true"' : ''}>${say(c, L).name}</a></li>`).join('')}</ul></nav>
    <div class="top-acts">
      <a class="lang" href="${base}${LANGS[L.otherCode].home}${path}" lang="${L.otherCode}" hreflang="${L.otherCode}">${L.other}</a>
      <a class="round" href="${home}#q" data-search-link aria-label="${L.search}">${icon('search', base)}</a>
      <button class="round" id="theme" type="button" hidden>${icon('moon', base)}${icon('sun', base)}</button>
    </div>
  </div>
</header>`;
const foot = (L, { base, home }) => `<footer class="foot">
  <div class="foot-in">
    <div class="foot-brand">
      <a class="brand" href="${home || './'}"><img src="${base}assets/icon.svg" width="48" height="48" alt=""><span>${L.brand}</span></a>
      <p>${icon('shield-check', base)}${L.privacy}</p>
    </div>
    <nav aria-labelledby="foot-sections"><h2 id="foot-sections">${L.sections}</h2><ul class="two">${shelves.map((c) => `<li><a href="${home}#${c.id}">${icon(c.icon, base)}${say(c, L).name}</a></li>`).join('')}</ul></nav>
    <nav aria-labelledby="foot-project"><h2 id="foot-project">${L.project}</h2><ul>
      <li><a href="${REPO}">${icon('code', base)}${L.code_}</a></li>
      <li><a href="${REPO}/issues/new">${icon('lightbulb', base)}${L.issue}</a></li>
      <li><a href="${REPO}/blob/main/LICENSE">${icon('scale', base)}${L.license}</a></li>
    </ul></nav>
  </div>
</footer>`;
const scripts = (L, base, main) => `${L.code === 'en' ? `<script type="module" src="${base}js/en.js"></script>\n` : ''}<script type="module" src="${base}js/${main}.js"></script>`;

const toolPage = (x, L) => {
  const me = say(x, L);
  const cat = shelves.find((c) => c.id === x.cat);
  const at = cat.tools.indexOf(x);
  const near = [...cat.tools.slice(at + 1), ...cat.tools.slice(0, at)].slice(0, 6); // التي بعدها في القسم ثم من أوله
  const to = { base: L.home ? '../../../' : '../../', home: '../../', path: `tools/${x.slug}/`, current: x.cat };
  return `${head(L, { title: `${me.name} | ${L.brand}`, desc: me.desc, path: to.path, base: to.base })}
<body class="tool" data-tool="${x.slug}">
${top(L, to)}
<main id="main">
  <div class="band">
    <div class="tool-head">
      ${plate(x, to.base)}
      <div>
        <h1>${me.name}</h1>
        <p>${me.desc}</p>
      </div>
    </div>
  </div>
  <div class="bench">
    <section id="work" class="work" aria-label="${me.name}">
      <noscript><p class="message error">${L.noscript}</p></noscript>
    </section>
${near.length ? `    <section class="near" aria-labelledby="near-title">
      <h2 id="near-title">${L.near(say(cat, L).name)}</h2>
      <ul class="cards">
${near.map((n) => `        <li>${card(n, `../${n.slug}/`, to.base, L)}</li>`).join('\n')}
      </ul>
    </section>
` : ''}  </div>
</main>
${foot(L, to)}
${scripts(L, to.base, 'page')}
</body>
</html>
`;
};

const SPANNER = 'M23 9.4A15.5 15.5 0 0 0 26 36.3V52a6 6 0 0 0 12 0V36.3A15.5 15.5 0 0 0 41 9.4V22l-4.5 6h-9L23 22z';
const homePage = (L) => {
  const base = L.home ? '../' : './';
  const to = { base, home: '', path: '' };
  return `${head(L, { title: L.title, desc: L.desc, path: '', base })}
<body class="home">
${top(L, to)}
<main id="main">
  <div class="hero">
    <div class="hero-in">
      <div class="hero-text">
        <h1>${L.h1(L.count(TOOLS.length))}</h1>
        <p>${L.lead}</p>
        <form role="search">
          <label class="sr" for="q">${L.search}</label>
          ${icon('search', base)}
          <input id="q" type="search" placeholder="${L.hint}" autocomplete="off" enterkeyhint="search">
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
    <div class="shelf-head">${plate(c, base, c.id)}<div><h2>${say(c, L).name}</h2><p>${L.count(c.tools.length)}</p></div></div>
    <ul class="cards">
${c.tools.map((x) => `      <li data-search="${esc(normalize(`${say(x, L).name} ${say(x, L).desc} ${x.keys} ${x.en.name} ${x.en.keys} ${say(c, L).name}`))}">${card(x, `tools/${x.slug}/`, base, L)}</li>`).join('\n')}
    </ul>
  </section>`).join('\n')}
    <p id="empty" class="empty" role="status" hidden>${L.empty}</p>
  </div>
</main>
${foot(L, to)}
${scripts(L, base, 'home')}
</body>
</html>
`;
};

const PATHS = ['', ...TOOLS.map((x) => `tools/${x.slug}/`)];
export const pages = () => ({
  ...Object.fromEntries(Object.values(LANGS).flatMap((L) => [
    [`${L.home}index.html`, homePage(L)],
    ...TOOLS.map((x) => [`${L.home}tools/${x.slug}/index.html`, toolPage(x, L)]),
  ])),
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(LANGS).flatMap((L) => PATHS.map((p) => `  <url><loc>${SITE}${L.home}${p}</loc></url>`)).join('\n')}\n</urlset>\n`,
});

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [path, html] of Object.entries(pages())) {
    const url = new URL(path, root);
    await mkdir(new URL('./', url), { recursive: true });
    if ((await readFile(url, 'utf8').catch(() => '')) !== html) await writeFile(url, html);
  }
  console.log(`تم: ${TOOLS.length} أداة بلغتين`);
}
