import test from 'node:test';
import assert from 'node:assert/strict';
import { sortLines } from '../tools/sort-lines/logic.js';

test('يرتب العربي أبجديًا والأرقام حسب قيمتها', () => {
  assert.equal(sortLines('موز\nتفاح\nبرتقال').text, 'برتقال\nتفاح\nموز');
  assert.equal(sortLines('ملف 10\nملف 2').text, 'ملف 2\nملف 10');
});
test('يحذف المكرر ويحافظ على الترتيب الأصلي', () => {
  assert.deepEqual(sortLines('ب\nأ \nب\n\nأ', { order: 'none', unique: true }), { text: 'ب\nأ', count: 2, removed: 2 });
});
