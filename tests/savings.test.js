import test from 'node:test';
import assert from 'node:assert/strict';
import { savings } from '../tools/savings/logic.js';

test('بدون عائد', () => assert.deepEqual([savings({ monthly: 500, years: 2 }).balance, savings({ monthly: 500, years: 2 }).growth], [12000, 0]));
test('مع عائد مركب يطابق المعادلة', () => {
  const r = savings({ start: 1000, monthly: 100, rate: 12, years: 1 });
  assert.ok(Math.abs(r.balance - (1000 * 1.01 ** 12 + 100 * ((1.01 ** 12 - 1) / 0.01))) < 1e-6);
  assert.equal(r.byYear.length, 1);
});
