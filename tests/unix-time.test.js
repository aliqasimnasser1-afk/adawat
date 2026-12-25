import test from 'node:test';
import assert from 'node:assert/strict';
import { fromUnix, toUnix, ago } from '../tools/unix-time/logic.js';

test('يميز الثواني من المللي ثانية', () => {
  assert.equal(fromUnix(1767225600).date.toISOString(), '2026-01-01T00:00:00.000Z');
  assert.deepEqual([fromUnix(1767225600000).unit, toUnix(fromUnix(1767225600000).date)], ['ms', 1767225600]);
  assert.equal(fromUnix(1e18), null);
});
test('المدة النسبية', () => assert.match(ago(0, 3 * 86400000), /3/));
