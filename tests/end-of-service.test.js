import test from 'node:test';
import assert from 'node:assert/strict';
import { endOfService } from '../tools/end-of-service/logic.js';

test('المكافأة الكاملة', () => {
  assert.equal(endOfService({ salary: 10000, years: 4 }).amount, 20000);
  assert.equal(endOfService({ salary: 10000, years: 8 }).amount, 55000);
});
test('نسب الاستقالة', () => {
  const amount = (years) => Math.round(endOfService({ salary: 6000, years, reason: 'quit' }).amount);
  assert.deepEqual([1.9, 3, 5, 6, 10].map(amount), [0, 3000, 5000, 14000, 45000]);
});
