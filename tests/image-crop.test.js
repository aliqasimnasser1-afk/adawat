import test from 'node:test';
import assert from 'node:assert/strict';
import { centered, moveBox, resizeBox, toPixels, parseRatio } from '../tools/image-crop/logic.js';

test('إطار في الوسط بالنسبة المطلوبة', () => {
  assert.deepEqual(centered(1000, 500, 1), { x: 250, y: 0, w: 500, h: 500 });
  assert.deepEqual(centered(1000, 500, null), { x: 0, y: 0, w: 1000, h: 500 });
});
test('التحريك لا يخرج عن الصورة', () => {
  assert.deepEqual(moveBox({ x: 10, y: 10, w: 50, h: 50 }, -100, 900, 100, 100), { x: 0, y: 50, w: 50, h: 50 });
});
test('تغيير المقاس من كل زاوية يبقى داخل الصورة ويحفظ النسبة', () => {
  for (const c of ['nw', 'ne', 'sw', 'se']) for (const r of [null, 1, parseRatio('9:16'), parseRatio('16:9')]) for (const [px, py] of [[-50, -50], [500, 500], [70, 20], [50, 50]]) {
    const b = resizeBox({ x: 30, y: 30, w: 40, h: 40 }, c, px, py, 100, 80, r);
    assert.ok(b.x >= -1e-9 && b.y >= -1e-9 && b.x + b.w <= 100 + 1e-9 && b.y + b.h <= 80 + 1e-9 && b.w > 0 && b.h > 0, JSON.stringify({ c, r, px, py, b }));
    if (r) assert.ok(Math.abs(b.w / b.h - r) < 1e-9);
  }
});
test('التحويل إلى بكسلات صحيحة', () => {
  assert.deepEqual(toPixels({ x: 0.4, y: 99.6, w: 100.2, h: 5 }, 100, 101), { x: 0, y: 100, w: 100, h: 1 });
});
