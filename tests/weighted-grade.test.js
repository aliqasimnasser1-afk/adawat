import test from 'node:test';
import assert from 'node:assert/strict';
import { weighted, needed } from '../tools/weighted-grade/logic.js';

test('ثلاث درجات بأوزان', () => assert.equal(weighted([{ score: 95, max: 100, weight: 30 }, { score: 80, max: 100, weight: 30 }, { score: 70, max: 100, weight: 40 }]).percent.toFixed(2), '80.50'));
test('درجة من مجموع مختلف', () => assert.equal(weighted([{ score: 15, max: 20, weight: 50 }]).percent, 75));
test('المطلوب للهدف', () => {
  assert.equal(needed([{ score: 80, max: 100, weight: 50 }], 85), 90);
  assert.equal(needed([{ score: 80, max: 100, weight: 100 }], 85), null);
});
