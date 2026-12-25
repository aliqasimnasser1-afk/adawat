import test from 'node:test';
import assert from 'node:assert/strict';
import { remaining, toHash, fromHash } from '../tools/countdown/logic.js';

test('تقسيم الوقت المتبقي', () => assert.deepEqual(remaining(1e6 + (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000, 1e6), { past: false, days: 2, hours: 3, minutes: 4, seconds: 5 }));
test('الموعد الماضي', () => assert.equal(remaining(0, 5000).past, true));
test('الرابط يحفظ الاسم العربي ويرفض التاريخ غير السليم', () => {
  assert.deepEqual(fromHash(toHash('سفر & إجازة', '2027-01-01T08:00')), { name: 'سفر & إجازة', at: '2027-01-01T08:00' });
  assert.equal(fromHash('#at=<script>').at, '');
});
