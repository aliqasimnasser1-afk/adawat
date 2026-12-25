import test from 'node:test';
import assert from 'node:assert/strict';
import { splitText } from '../tools/split-text/logic.js';

test('لا يتجاوز الحد ولا يفقد كلمة', () => {
  const text = 'كلمة '.repeat(300).trim();
  const parts = splitText(text, 100);
  assert.ok(parts.length > 9 && parts.every((p) => [...p].length <= 100));
  assert.equal(parts.map((p) => p.replace(/ \(\d+\/\d+\)$/, '')).join(' '), text);
});
test('النص القصير يبقى كما هو', () => assert.deepEqual(splitText(' مرحبا ', 50), ['مرحبا']));
test('يقطع الكلمة الأطول من الحد فقط', () => assert.deepEqual(splitText('a'.repeat(25), 10, false), ['a'.repeat(10), 'a'.repeat(10), 'a'.repeat(5)]));
