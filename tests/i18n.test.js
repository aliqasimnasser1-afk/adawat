import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { EN } from '../js/en.js';
import { TOOLS, CATEGORIES } from '../js/tools.js';

const root = new URL('../', import.meta.url);
const files = [...readdirSync(new URL('js/', root)).filter((f) => f !== 'en.js').map((f) => `js/${f}`),
  ...TOOLS.flatMap(({ slug }) => readdirSync(new URL(`tools/${slug}/`, root)).filter((f) => f.endsWith('.js')).map((f) => `tools/${slug}/${f}`))];

test('كل نص في الواجهة له ترجمة', () => {
  const missing = [];
  let seen = 0;
  for (const f of files) {
    const src = readFileSync(new URL(f, root), 'utf8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, '');
    for (const [, raw] of src.matchAll(/(?<![\w.$])t\('((?:[^'\\]|\\.)*)'\)/g)) {
      const text = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'");
      seen += 1;
      if (!(text in EN)) missing.push(`${f}: ${text}`);
    }
  }
  assert.ok(seen > 800);
  assert.deepEqual(missing, []);
});
test('الترجمة تحافظ على أماكن القيم', () => {
  const slots = (s) => [...new Set(s.match(/\{\d\}/g))].sort().join();
  for (const [ar, en] of Object.entries(EN)) if (typeof en === 'string') assert.equal(slots(en), slots(ar), ar);
});
test('كل أداة وقسم له اسم إنجليزي وأيقونة موجودة', () => {
  const icons = readFileSync(new URL('assets/icons.svg', root), 'utf8');
  for (const x of [...TOOLS, ...CATEGORIES]) {
    assert.ok(x.en.name && !/[\u0600-\u06FF]/.test(x.en.name), x.slug ?? x.id);
    assert.ok(icons.includes(`id="${x.icon}"`), x.icon);
  }
});
