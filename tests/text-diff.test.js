import test from 'node:test';
import assert from 'node:assert/strict';
import { diff } from '../tools/text-diff/logic.js';

const join = (parts, skip) => parts.filter((p) => p.type !== skip).map((p) => p.text).join('');

test('يحدد الكلمة المضافة والمحذوفة', () => {
  assert.deepEqual(diff('أنا أحب القهوة', 'أنا أحب الشاي'), [
    { type: 'same', text: 'أنا أحب ' }, { type: 'del', text: 'القهوة' }, { type: 'add', text: 'الشاي' }]);
});
test('يمكن استرجاع النصين من النتيجة', () => {
  const a = 'سطر أول\nسطر ثان\nسطر ثالث\n';
  const b = 'سطر أول\nجديد\nسطر ثالث\nرابع';
  for (const by of ['word', 'line']) {
    assert.equal(join(diff(a, b, by), 'add'), a);
    assert.equal(join(diff(a, b, by), 'del'), b);
  }
});
test('النص الأكبر من الحد يرجع null', () => {
  assert.equal(diff('أ '.repeat(5000), 'ب '.repeat(5000)), null);
});
