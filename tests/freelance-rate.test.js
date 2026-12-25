import test from 'node:test';
import assert from 'node:assert/strict';
import { hourlyRate } from '../tools/freelance-rate/logic.js';

test('سعر الساعة', () => {
  const r = hourlyRate({ income: 9000, costs: 1000, days: 5, hours: 5, weeksOff: 4, margin: 0 });
  assert.deepEqual([r.billable, r.yearly, r.hour, r.day], [1200, 120000, 100, 500]);
});
