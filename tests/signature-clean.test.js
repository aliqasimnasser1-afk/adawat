import test from 'node:test';
import assert from 'node:assert/strict';
import { extractInk } from '../tools/signature-clean/logic.js';

const [W, H] = [100, 60];
const paper = (ink) => { // ورقة عليها ظل متدرج وخط حبر
  const d = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = ink && y >= 28 && y < 31 && x >= 20 && x < 80 ? 30 : 230 - x * 0.8;
    d.set([v, v, v, 255], (y * W + x) * 4);
  }
  return d;
};
test('الورقة تصير شفافة رغم الظل والحبر يبقى', () => {
  const d = paper(true);
  const box = extractInk(d, W, H);
  assert.deepEqual(box, { x0: 20, y0: 28, x1: 79, y1: 30 });
  assert.equal(d[(5 * W + 95) * 4 + 3], 0);
  assert.equal(d[(29 * W + 50) * 4 + 3], 255);
});
test('تلوين الحبر والورقة الفارغة', () => {
  const d = paper(true);
  extractInk(d, W, H, { color: [1, 2, 3] });
  assert.deepEqual([...d.subarray((29 * W + 50) * 4, (29 * W + 50) * 4 + 3)], [1, 2, 3]);
  assert.equal(extractInk(paper(false), W, H), null);
});
