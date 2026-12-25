import test from 'node:test';
import assert from 'node:assert/strict';
import { filterLines } from '../tools/filter-lines/logic.js';

const text = 'أحمد الرياض\nسارة جدة\nخالد الرياض 2';
test('إبقاء وحذف مع تجاهل الهمزات', () => {
  assert.deepEqual(filterLines(text, { words: 'احمد، جده' }).lines, ['أحمد الرياض', 'سارة جدة']);
  assert.deepEqual(filterLines(text, { words: 'الرياض', keep: false }).lines, ['سارة جدة']);
});
test('كل الكلمات معًا', () => assert.deepEqual(filterLines(text, { words: 'الرياض,2', match: 'all' }).lines, ['خالد الرياض 2']));
test('بدون كلمات لا يتغير شيء', () => assert.equal(filterLines(text, { words: ' , ' }).removed, 0));
