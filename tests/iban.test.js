import test from 'node:test';
import assert from 'node:assert/strict';
import { checkIban } from '../tools/iban/logic.js';

test('آيبان سعودي تجريبي صحيح', () => {
  const r = checkIban('sa03 8000 0000 6080 1016 7519');
  assert.deepEqual([r.valid, r.country, r.bank], [true, 'السعودية', 'مصرف الراجحي']);
  assert.equal(r.spaced, 'SA03 8000 0000 6080 1016 7519');
});
test('دول أخرى', () => assert.ok(checkIban('GB82 WEST 1234 5698 7654 32').valid));
test('رقم خطأ أو ناقص', () => {
  assert.match(checkIban('SA0380000000608010167518').error, /التحقق/);
  assert.match(checkIban('SA038000000060801016751').error, /24/);
  assert.ok(checkIban('123').error);
});
