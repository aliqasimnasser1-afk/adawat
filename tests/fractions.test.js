import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFraction, calc, show, mixed } from '../tools/fractions/logic.js';

const go = (a, op, b) => show(calc(parseFraction(a), op, parseFraction(b)));
test('العمليات الأربع مع التبسيط', () => {
  assert.equal(go('3/4', '+', '1/4'), '1');
  assert.equal(go('1 1/2', '-', '2'), '-1/2');
  assert.equal(go('2/3', '*', '3/8'), '1/4');
  assert.equal(go('0.25', '/', '1/2'), '1/2');
});
test('القسمة على صفر والكسر الخطأ', () => {
  assert.equal(calc([1, 2], '/', [0, 1]), null);
  assert.equal(parseFraction('1/0'), null);
  assert.equal(parseFraction('س'), null);
});
test('العدد الكسري', () => assert.deepEqual([mixed([7, 3]), mixed([-7, 3]), mixed([1, 3])], ['2 1/3', '-2 1/3', '1/3']));
