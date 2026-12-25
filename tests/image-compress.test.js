import test from 'node:test';
import assert from 'node:assert/strict';
import { fitWithin, savings } from '../tools/image-compress/logic.js';
import { rename, uniqueNames } from '../js/names.js';

test('تصغير البعد الأطول مع الحفاظ على التناسب', () => {
  assert.deepEqual(fitWithin(4000, 3000, 1920), { width: 1920, height: 1440 });
  assert.deepEqual(fitWithin(800, 600, 1920), { width: 800, height: 600 });
  assert.deepEqual(fitWithin(800, 600, 0), { width: 800, height: 600 });
});
test('نسبة التوفير', () => assert.match(savings(1000, 250), /75%/));
test('أسماء الملفات', () => {
  assert.equal(rename('a.b.png', 'مضغوطة', 'jpg'), 'a.b-مضغوطة.jpg');
  assert.deepEqual(uniqueNames(['a.jpg', 'a.jpg', 'b.jpg']), ['a.jpg', 'a-2.jpg', 'b.jpg']);
});
