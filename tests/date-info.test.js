import test from 'node:test';
import assert from 'node:assert/strict';
import { parseISO } from '../js/dates.js';
import { dateInfo, isoWeek, isLeap } from '../tools/date-info/logic.js';

test('أسابيع ISO على حدود السنة', () => {
  assert.deepEqual(isoWeek(parseISO('2021-01-03')), { year: 2020, week: 53 });
  assert.deepEqual(isoWeek(parseISO('2024-12-30')), { year: 2025, week: 1 });
});
test('اليوم في السنة والكبيسة', () => {
  assert.deepEqual([dateInfo(parseISO('2024-12-31')).dayOfYear, dateInfo(parseISO('2024-12-31')).left], [366, 0]);
  assert.deepEqual([1900, 2000, 2024].map(isLeap), [false, true, true]);
});
