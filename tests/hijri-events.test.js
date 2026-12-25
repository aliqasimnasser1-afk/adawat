import test from 'node:test';
import assert from 'node:assert/strict';
import { utc, toISO } from '../js/dates.js';
import { upcoming } from '../tools/hijri-events/logic.js';

test('المواعيد القادمة مرتبة وكلها في المستقبل', () => {
  const list = upcoming(utc(2026, 1, 1));
  assert.equal(list.length, 6);
  assert.ok(list.every((e, i) => e.left >= 0 && (i === 0 || e.left >= list[i - 1].left)));
  assert.equal(toISO(list.find((e) => e.name === 'أول رمضان').date), '2026-02-18');
});
test('يوم المناسبة نفسه يُحسب صفرًا', () => assert.equal(upcoming(utc(2026, 2, 18))[0].left, 0));
