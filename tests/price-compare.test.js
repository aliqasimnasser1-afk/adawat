import test from 'node:test';
import assert from 'node:assert/strict';
import { comparePrices } from '../tools/price-compare/logic.js';

test('يحسب سعر الكيلو ويرتب', () => {
  const r = comparePrices([{ name: 'أ', price: 10, size: 500, unit: 'g' }, { name: 'ب', price: 15, size: 1, unit: 'kg' }]);
  assert.deepEqual(r.list.map((x) => [x.name, x.unitPrice]), [['ب', 15], ['أ', 20]]);
  assert.equal(r.per, 'للكيلو');
  assert.equal(r.saving, 25);
});
test('عدد العبوات', () => assert.equal(comparePrices([{ price: 12, size: 200, unit: 'ml', qty: 6 }, { price: 99, size: 1, unit: 'l' }]).list[0].unitPrice.toFixed(4), '10.0000'));
test('لا يقارن الوزن بالحجم', () => assert.ok(comparePrices([{ price: 1, size: 1, unit: 'g' }, { price: 1, size: 1, unit: 'l' }]).error));
