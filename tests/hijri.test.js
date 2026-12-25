import test from 'node:test';
import assert from 'node:assert/strict';
import { utc, toISO } from '../js/dates.js';
import { hijriToGregorian, gregorianToHijri } from '../tools/hijri/logic.js';

test('تواريخ معروفة', () => {
  assert.equal(toISO(hijriToGregorian(1445, 9, 1).date), '2024-03-11');
  assert.equal(toISO(hijriToGregorian(1446, 1, 1).date), '2024-07-07');
  assert.deepEqual(gregorianToHijri(utc(2024, 7, 7)).hijri, { y: 1446, m: 1, d: 1 });
});
test('الذهاب والعودة يعطيان نفس التاريخ', () => {
  for (let t = +utc(1901, 1, 1); t < +utc(2077, 1, 1); t += 864e5 * 13) {
    const { y, m, d } = gregorianToHijri(new Date(t)).hijri;
    assert.equal(+hijriToGregorian(y, m, d).date, t);
  }
});
test('يرفض اليوم غير الموجود والسنة خارج المدى', () => {
  const months = Array.from({ length: 12 }, (_, i) => hijriToGregorian(1446, i + 1, 30));
  assert.ok(months.some((r) => r.error) && months.some((r) => r.date));
  assert.ok(hijriToGregorian(1200, 1, 1).error);
});
