import test from 'node:test';
import assert from 'node:assert/strict';
import { goldPrice } from '../tools/gold/logic.js';

test('عيار 21 مع المصنعية والضريبة', () => {
  const r = goldPrice({ gram24: 400, weight: 10, karat: 21, making: 20, vat: 15 });
  assert.deepEqual([r.gram, r.metal, r.work, r.tax, r.total].map(Math.round), [350, 3500, 200, 555, 4255]);
});
test('من سعر الأونصة', () => assert.ok(Math.abs(goldPrice({ ounce: 3110.34768, weight: 1, karat: 24 }).total - 100) < 1e-9));
