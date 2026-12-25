import test from 'node:test';
import assert from 'node:assert/strict';
import { abjad, letterValues } from '../tools/abjad/logic.js';

test('قيم معروفة', () => {
  assert.equal(abjad('بسم الله الرحمن الرحيم'), 786);
  assert.equal(abjad('الله'), 66);
  assert.equal(abjad('محمد'), 92);
});
test('آخر الحروف والتشكيل', () => {
  assert.equal(abjad('غ'), 1000);
  assert.equal(abjad('مُحَمَّد'), 92);
  assert.deepEqual(letterValues('أب!'), [['أ', 1], ['ب', 2]]);
});
