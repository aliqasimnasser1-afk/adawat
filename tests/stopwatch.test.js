import test from 'node:test';
import assert from 'node:assert/strict';
import { createWatch, clock } from '../tools/stopwatch/logic.js';

test('التنسيق', () => assert.deepEqual([clock(0), clock(61230), clock(3600000)], ['00:00.00', '01:01.23', '1:00:00.00']));
test('الإيقاف والمتابعة واللفات', () => {
  let t = 0;
  const w = createWatch(() => t);
  w.start(); t = 1000; w.lap(); t = 1500; w.pause();
  t = 9000; assert.equal(w.elapsed(), 1500);
  w.start(); t = 9500; w.lap();
  assert.deepEqual(w.laps, [{ total: 1000, split: 1000 }, { total: 2000, split: 1000 }]);
  w.reset(); assert.equal(w.elapsed(), 0);
});
