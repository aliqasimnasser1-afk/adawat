import test from 'node:test';
import assert from 'node:assert/strict';
import { parseISO, toISO } from '../js/dates.js';
import { dueDate } from '../tools/due-date/logic.js';

test('280 يومًا من آخر دورة', () => {
  const r = dueDate(parseISO('2026-01-01'), parseISO('2026-03-12'));
  assert.equal(toISO(r.due), '2026-10-08');
  assert.deepEqual([r.week, r.day, r.third, r.left], [10, 0, 1, 210]);
});
test('الدورة الأطول تؤخر الموعد', () => assert.equal(toISO(dueDate(parseISO('2026-01-01'), parseISO('2026-03-12'), 35).due), '2026-10-15'));
