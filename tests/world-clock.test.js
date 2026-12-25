import test from 'node:test';
import assert from 'node:assert/strict';
import { CITIES, offset, toInstant, cityTime } from '../tools/world-clock/logic.js';

test('كل المدن معروفة في النظام', () => { for (const [z] of CITIES) assert.ok(Number.isFinite(offset(new Date(), z)), z); });
test('التوقيت الصيفي', () => {
  assert.equal(offset(new Date('2026-01-15T12:00Z'), 'Europe/London'), 0);
  assert.equal(offset(new Date('2026-07-15T12:00Z'), 'Europe/London'), 60);
});
test('تحويل موعد من الرياض إلى نيويورك', () => {
  const t = toInstant('2026-01-15T02:00', 'Asia/Riyadh');
  assert.equal(t.toISOString(), '2026-01-14T23:00:00.000Z');
  const c = cityTime(t, 'America/New_York');
  assert.deepEqual([c.time, c.gmt], ['6:00 م', 'GMT-5']);
  assert.equal(cityTime(t, 'Asia/Kolkata').gmt, 'GMT+5:30');
});
