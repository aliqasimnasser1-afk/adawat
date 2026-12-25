import test from 'node:test';
import assert from 'node:assert/strict';
import { sumTimes, hms } from '../tools/time-sum/logic.js';

test('يجمع المدد بأشكالها', () => {
  assert.equal(hms(sumTimes('1:30\n٢:٤٥\n20').total), '4:35');
  assert.equal(hms(sumTimes('0:00:50, 0:00:20').total), '0:01:10');
});
test('الطرح والخطأ', () => {
  assert.equal(hms(sumTimes('8:00\n-0:30').total), '7:30');
  assert.equal(hms(sumTimes('-1:15').total), '-1:15');
  assert.match(sumTimes('1:75').error, /1:75/);
});
