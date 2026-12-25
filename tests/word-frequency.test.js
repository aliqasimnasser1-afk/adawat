import test from 'node:test';
import assert from 'node:assert/strict';
import { wordFrequency } from '../tools/word-frequency/logic.js';

test('يعد الكلمات ويتجاهل التشكيل', () => {
  const r = wordFrequency('كتابٌ جديد، كتاب قديم. كِتاب!');
  assert.deepEqual(r.list[0], ['كتاب', 3]);
  assert.equal(r.total, 5);
});
test('الحد الأدنى للتكرار والطول', () => {
  assert.deepEqual(wordFrequency('a bb bb ccc', { min: 2 }).list, [['bb', 2]]);
  assert.deepEqual(wordFrequency('a bb ccc', { minLength: 3 }).list, [['ccc', 1]]);
});
