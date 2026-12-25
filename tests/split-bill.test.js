import test from 'node:test';
import assert from 'node:assert/strict';
import { splitBill } from '../tools/split-bill/logic.js';

test('مع البقشيش', () => assert.equal(splitBill({ total: 200, people: 4, tip: 10 }).share.toFixed(2), '55.00'));
test('التقريب للأعلى', () => {
  const r = splitBill({ total: 100, people: 3, round: 5 });
  assert.deepEqual([r.share, r.extra], [35, 5]);
  assert.equal(splitBill({ total: 100, people: 4, round: 5 }).share, 25);
});
