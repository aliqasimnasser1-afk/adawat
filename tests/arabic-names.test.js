import test from 'node:test';
import assert from 'node:assert/strict';
import { nameToLatin } from '../tools/arabic-names/logic.js';

test('الأسماء المعروفة بأي شكل للهمزة', () => {
  assert.deepEqual(nameToLatin('أحمد بن علي'), { text: 'Ahmed bin Ali', guessed: [] });
  assert.equal(nameToLatin('فاطمة، احمد').text, 'Fatimah، Ahmed');
});
test('عبد مع مسافة أو بدونها', () => assert.equal(nameToLatin('عبد الله عبدالرحمن').text, 'Abdullah Abdulrahman'));
test('أل التعريف والأسماء غير المعروفة', () => {
  assert.equal(nameToLatin('القاسم').text, 'Alqasim');
  assert.deepEqual(nameToLatin('درويش').guessed, ['درويش']);
  assert.match(nameToLatin('درويش').text, /^[A-Z][a-z]+$/);
});
