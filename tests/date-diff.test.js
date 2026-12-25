import test from 'node:test';
import assert from 'node:assert/strict';
import { utc } from '../js/dates.js';
import { dateDiff, workDays } from '../tools/date-diff/logic.js';

test('الفرق بالأيام والتفصيل', () => {
  const r = dateDiff(utc(2026, 1, 31), utc(2026, 3, 1));
  assert.equal(r.days, 29);
  assert.deepEqual(r.ymd, { years: 0, months: 1, days: 1 });
});
test('ترتيب التاريخين لا يهم', () => {
  assert.equal(dateDiff(utc(2026, 5, 10), utc(2026, 5, 1)).days, 9);
});
test('أيام العمل تطابق العد يومًا بيوم', () => {
  for (let s = 0; s < 7; s++) for (let n = 0; n < 30; n++) {
    const a = utc(2026, 12, 1 + s);
    let want = 0;
    for (let i = 0; i < n; i++) if (new Date(+a + i * 864e5).getUTCDay() < 5) want++;
    assert.equal(workDays(a, new Date(+a + n * 864e5)), want);
  }
});
test('حساب اليوم الأخير', () => assert.equal(dateDiff(utc(2026, 5, 1), utc(2026, 5, 1), true).days, 1));
