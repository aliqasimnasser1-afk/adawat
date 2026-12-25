import test from 'node:test';
import assert from 'node:assert/strict';
import { places } from '../tools/image-watermark/logic.js';

test('الزوايا والوسط', () => {
  assert.deepEqual(places(1000, 500, 200, 40, 'bottom-right'), [[785, 445]]);
  assert.deepEqual(places(1000, 500, 200, 40, 'top-left'), [[15, 15]]);
  assert.deepEqual(places(1000, 500, 200, 40, 'middle-center'), [[400, 230]]);
});
test('التكرار يغطي الصورة', () => {
  const p = places(1000, 500, 200, 40, 'tile');
  assert.ok(p.length > 10 && Math.min(...p.map(([x]) => x)) <= -500 && Math.max(...p.map(([, y]) => y)) >= 250);
});
