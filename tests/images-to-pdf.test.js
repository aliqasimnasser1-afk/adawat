import test from 'node:test';
import assert from 'node:assert/strict';
import { layout, SIZES } from '../tools/images-to-pdf/logic.js';

test('الصورة العرضية تأخذ صفحة عرضية والطولية صفحة طولية', () => {
  assert.deepEqual(layout(2000, 1000, 'a4', 0).page, [...SIZES.a4].reverse());
  assert.deepEqual(layout(1000, 2000, 'a4', 0).page, SIZES.a4);
});
test('الصورة داخل الهوامش وفي الوسط', () => {
  const l = layout(1000, 1000, 'a4', 24);
  assert.ok(l.x >= 24 && l.y >= 24);
  assert.ok(Math.abs(l.x * 2 + l.width - l.page[0]) < 1e-9 && Math.abs(l.y * 2 + l.height - l.page[1]) < 1e-9);
  assert.equal(l.width, l.height);
});
test('مقاس الصورة نفسه', () => assert.deepEqual(layout(400, 200, 'fit', 10).page, [320, 170]));
