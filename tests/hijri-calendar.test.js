import test from 'node:test';
import assert from 'node:assert/strict';
import { toISO, toHijri } from '../js/dates.js';
import { hijriMonth, shiftMonth } from '../tools/hijri-calendar/logic.js';

test('رمضان 1447', () => {
  const r = hijriMonth({ y: 1447, m: 9 });
  assert.equal(toISO(r.days[0].date), '2026-02-18');
  assert.ok([29, 30].includes(r.days.length));
  assert.equal(r.offset, 3); // الأربعاء
});
test('كل شهور عشر سنوات 29 أو 30 يومًا ومتصلة', () => {
  for (let c = { y: 1445, m: 1 }; c.y < 1455; c = shiftMonth(c, 1)) {
    const { days } = hijriMonth(c);
    assert.ok([29, 30].includes(days.length), `${c.y}-${c.m}`);
    assert.equal(toHijri(days.at(-1).date).m, c.m);
  }
});
test('الانتقال بين السنوات', () => assert.deepEqual([shiftMonth({ y: 1447, m: 12 }, 1), shiftMonth({ y: 1447, m: 1 }, -1)], [{ y: 1448, m: 1 }, { y: 1446, m: 12 }]));
