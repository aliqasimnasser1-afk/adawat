import test from 'node:test';
import assert from 'node:assert/strict';
import { vat } from '../tools/vat/logic.js';

test('يضيف الضريبة', () => assert.deepEqual(vat(100, 15, 'add'), { base: 100, tax: 15, total: 115 }));
test('يستخرج الضريبة', () => assert.deepEqual(vat(115, 15, 'extract'), { base: 100, tax: 15, total: 115 }));
test('المجموع يساوي الأساس مع الضريبة دائمًا', () => {
  for (const n of [0.99, 19.95, 333.33, 1234.56]) {
    const r = vat(n, 15, 'extract');
    assert.equal((r.base + r.tax).toFixed(2), r.total.toFixed(2));
  }
});
