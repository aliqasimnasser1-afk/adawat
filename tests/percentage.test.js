import test from 'node:test';
import assert from 'node:assert/strict';
import { percentOf, whatPercent, change } from '../tools/percentage/logic.js';

test('العمليات الثلاث', () => {
  assert.equal(percentOf(20, 350), 70);
  assert.equal(whatPercent(45, 60), 75);
  assert.equal(change(80, 100), 25);
  assert.equal(change(100, 80), -20);
});
test('القسمة على صفر ترجع null', () => {
  assert.equal(whatPercent(5, 0), null);
  assert.equal(change(0, 5), null);
});
