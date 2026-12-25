import test from 'node:test';
import assert from 'node:assert/strict';
import { monthlyFor, monthsFor } from '../tools/savings-goal/logic.js';

test('المبلغ الشهري', () => {
  assert.equal(monthlyFor({ target: 13000, start: 1000, months: 12 }), 1000);
  assert.ok(monthlyFor({ target: 12000, months: 12, rate: 5 }) < 1000);
});
test('المدة تُقرّب للأعلى', () => assert.equal(monthsFor({ target: 1000, monthly: 300 }), 4));
