import test from 'node:test';
import assert from 'node:assert/strict';
import { findHidden, removeHidden } from '../tools/hidden-chars/logic.js';

test('يحدد الرمز ومكانه', () => {
  const [e] = findHidden('أ\nب\u200Bج\u200B');
  assert.deepEqual([e.code, e.name, e.count, e.places], ['U+200B', 'مسافة صفرية', 2, ['2:2', '2:4']]);
});
test('النص العادي نظيف', () => assert.deepEqual(findHidden('مرحبا بكم 123\nhello'), []));
test('التنظيف يبدّل المسافات الخاصة ويبقي الأسطر', () => assert.equal(removeHidden('a\u00A0b\u200B\nc\td'), 'a b\nc\td'));
