import test from 'node:test';
import assert from 'node:assert/strict';
import { parseList, stats } from '../tools/average/logic.js';

test('قراءة القائمة', () => {
  assert.deepEqual(parseList('1, 2,3\n١٬٢٠٠ 1,500 -4').nums, [1, 2, 3, 1200, 1500, -4]);
  assert.match(parseList('1 س').error, /س/);
});
test('المقاييس', () => {
  const s = stats([2, 4, 4, 4, 5, 5, 7, 9]);
  assert.deepEqual([s.mean, s.median, s.mode, s.sd], [5, 4.5, [4], 2]);
  assert.deepEqual(stats([1, 2]).mode, []);
});
