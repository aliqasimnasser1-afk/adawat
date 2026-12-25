import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from '../vendor/pdf-lib.js';
import { parseRanges } from '../js/ranges.js';
import { extractPages } from '../tools/pdf-extract/logic.js';

test('قراءة نطاق الصفحات', () => {
  assert.deepEqual(parseRanges('1-3, 5', 9).pages, [1, 2, 3, 5]);
  assert.deepEqual(parseRanges('٢ - ٤، 8-', 9).pages, [2, 3, 4, 8, 9]);
  assert.deepEqual(parseRanges('3-1', 5).pages, [3, 2, 1]);
  for (const bad of ['', '0', '10', 'abc', '-', '1-99']) assert.ok(parseRanges(bad, 9).error, bad);
});
test('الحفظ والحذف', async () => {
  const d = await PDFDocument.create();
  [10, 20, 30, 40].forEach((w) => d.addPage([w, 9]));
  const widths = async (r) => (await PDFDocument.load(r.bytes)).getPages().map((p) => p.getWidth());
  assert.deepEqual(await widths(await extractPages(PDFDocument, d, [4, 1])), [40, 10]);
  assert.deepEqual(await widths(await extractPages(PDFDocument, d, [2, 3], 'drop')), [10, 40]);
  assert.ok((await extractPages(PDFDocument, d, [1, 2, 3, 4], 'drop')).error);
});
