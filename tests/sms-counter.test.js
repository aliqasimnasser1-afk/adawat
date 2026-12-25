import test from 'node:test';
import assert from 'node:assert/strict';
import { smsInfo } from '../tools/sms-counter/logic.js';

test('حدود الرسالة الإنجليزية', () => {
  assert.equal(smsInfo('a'.repeat(160)).parts, 1);
  assert.equal(smsInfo('a'.repeat(161)).parts, 2);
  assert.equal(smsInfo('€').length, 2);
});
test('حدود الرسالة العربية', () => {
  assert.equal(smsInfo('ع'.repeat(70)).parts, 1);
  assert.deepEqual([smsInfo('ع'.repeat(71)).parts, smsInfo('ع'.repeat(71)).left], [2, 63]);
});
test('الإيموجي خانتان والنص الفارغ صفر', () => {
  assert.equal(smsInfo('🎉').length, 2);
  assert.equal(smsInfo('').parts, 0);
});
