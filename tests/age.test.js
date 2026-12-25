import test from 'node:test';
import assert from 'node:assert/strict';
import { utc } from '../js/dates.js';
import { age } from '../tools/age/logic.js';

test('العمر قبل يوم الميلاد وبعده', () => {
  const before = age(utc(2000, 6, 15), utc(2026, 6, 14));
  assert.deepEqual([before.years, before.months, before.days, before.untilNext], [25, 11, 30, 1]);
  const on = age(utc(2000, 6, 15), utc(2026, 6, 15));
  assert.deepEqual([on.years, on.months, on.days, on.untilNext], [26, 0, 0, 0]);
});
test('مواليد 29 فبراير', () => {
  const a = age(utc(2004, 2, 29), utc(2025, 2, 28));
  assert.deepEqual([a.years, a.months, a.days], [21, 0, 0]);
});
test('العمر الهجري أكبر من الميلادي مع الوقت', () => {
  assert.equal(age(utc(1970, 1, 1), utc(2026, 1, 1)).hijriYears, 57);
});
