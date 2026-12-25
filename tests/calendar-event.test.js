import test from 'node:test';
import assert from 'node:assert/strict';
import { toIcs, fold } from '../tools/calendar-event/logic.js';

const now = new Date('2026-01-01T00:00:00Z');
test('موعد بوقت وتذكير', () => {
  const s = toIcs({ title: 'اجتماع، مهم', start: '2026-02-01T10:00Z', end: '2026-02-01T11:00Z', remind: 30, uid: 'x', now });
  assert.match(s, /DTSTART:20260201T100000Z\r\nDTEND:20260201T110000Z/);
  assert.match(s, /TRIGGER:-PT30M/);
  assert.ok(s.endsWith('END:VCALENDAR\r\n'));
});
test('اليوم الكامل ينتهي في اليوم التالي', () => assert.match(toIcs({ title: 'أ', start: '2026-02-28T00:00', end: '2026-02-28T00:00', allDay: true, uid: 'x', now }), /DTSTART;VALUE=DATE:20260228\r\nDTEND;VALUE=DATE:20260301/));
test('الهروب وطي الأسطر الطويلة', () => {
  assert.match(toIcs({ title: 'a;b,c\nd', start: '2026-02-01T10:00Z', end: '2026-02-01T11:00Z', uid: 'x', now }), /SUMMARY:a\\;b\\,c\\nd/);
  const f = fold('SUMMARY:' + 'ع'.repeat(100));
  assert.ok(f.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75));
  assert.equal(f.replace(/\r\n /g, ''), 'SUMMARY:' + 'ع'.repeat(100));
});
