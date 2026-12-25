import test from 'node:test';
import assert from 'node:assert/strict';
import { findReplace } from '../tools/find-replace/logic.js';

test('استبدال حرفي بدون تفسير الرموز', () => {
  assert.deepEqual(findReplace('a.b a+b', { find: 'a.b', replace: '$&' }), { text: '$& a+b', count: 1 });
});
test('الكلمة الكاملة في العربية', () => {
  assert.equal(findReplace('علم المعلم علم', { find: 'علم', replace: 'فن', whole: true }).text, 'فن المعلم فن');
});
test('حالة الحروف والتعبير النمطي', () => {
  assert.equal(findReplace('Cat cat', { find: 'cat', replace: 'x', matchCase: true }).text, 'Cat x');
  assert.equal(findReplace('2026-01', { find: '(\\d+)-(\\d+)', replace: '$2/$1', regex: true }).text, '01/2026');
  assert.ok(findReplace('a', { find: '(', regex: true }).error);
});
