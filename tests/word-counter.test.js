import test from 'node:test';
import assert from 'node:assert/strict';
import { countText } from '../tools/word-counter/logic.js';

test('يعد الكلمات العربية المشكّلة ككلمة واحدة', () => {
  assert.equal(countText('السَّلامُ عَلَيْكُم').words, 2);
});
test('يعد الجمل والفقرات', () => {
  const c = countText('مرحبا. كيف الحال؟\n\nأنا بخير!');
  assert.deepEqual([c.words, c.sentences, c.paragraphs], [5, 3, 2]);
});
test('النص الفارغ يعطي أصفارًا', () => {
  assert.deepEqual(countText('  \n '), { words: 0, chars: 3, charsNoSpaces: 0, sentences: 0, paragraphs: 0, seconds: 0 });
});
