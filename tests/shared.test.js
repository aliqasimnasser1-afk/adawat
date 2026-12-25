import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { toNumber, round, fileSize, plural, normalize, DAY } from '../js/format.js';
import { parseISO } from '../js/dates.js';
import { TOOLS, CATEGORIES } from '../js/tools.js';
import { pages } from '../scripts/build.mjs';

test('قراءة الأرقام العربية والإنجليزية', () => {
  assert.equal(toNumber('١٬٢٥٠٫٥'), 1250.5);
  assert.equal(toNumber(' 1,250.5 '), 1250.5);
  assert.equal(toNumber(''), null);
  assert.ok(Number.isNaN(toNumber('12a')));
});
test('التقريب', () => {
  assert.equal(round(1.005), 1.01);
  assert.equal(round(-2.345), -2.35);
  assert.equal(round(1e-9), 0);
});
test('أحجام الملفات والعدد مع المعدود', () => {
  assert.equal(fileSize(1536), '1.5 KB');
  assert.deepEqual([1, 2, 5, 11, 100].map((n) => plural(n, DAY)), ['يوم واحد', 'يومان', '5 أيام', '11 يومًا', '100 يوم']);
});
test('البحث يتجاهل الهمزات والتشكيل', () => assert.equal(normalize('إزالة التَّشكيل'), 'ازاله التشكيل'));
test('يرفض التاريخ غير الموجود', () => assert.equal(parseISO('2026-02-30'), null));
test('السجل سليم بدون تكرار', () => {
  assert.equal(new Set(TOOLS.map((t) => t.slug)).size, TOOLS.length);
  for (const t of TOOLS) assert.ok(CATEGORIES.some((c) => c.id === t.cat), t.slug);
});
test('الصفحات المولّدة محدّثة (npm run build)', async () => {
  for (const [path, html] of Object.entries(pages())) {
    assert.equal((await readFile(new URL(`../${path}`, import.meta.url), 'utf8')).replace(/\r\n/g, '\n'), html, path);
  }
});
