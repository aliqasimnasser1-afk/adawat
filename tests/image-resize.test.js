import test from 'node:test';
import assert from 'node:assert/strict';
import { targetSize } from '../tools/image-resize/logic.js';

const px = { mode: 'px', width: null, height: null, keep: true };
test('بُعد واحد يحافظ على التناسب', () => {
  assert.deepEqual(targetSize(2000, 1000, { ...px, width: 1000 }), { width: 1000, height: 500 });
  assert.deepEqual(targetSize(2000, 1000, { ...px, height: 100 }), { width: 200, height: 100 });
});
test('البعدان مع التناسب يعنيان أكبر مقاس يتسع داخلهما', () => {
  assert.deepEqual(targetSize(2000, 1000, { ...px, width: 500, height: 500 }), { width: 500, height: 250 });
  assert.deepEqual(targetSize(2000, 1000, { ...px, width: 500, height: 500, keep: false }), { width: 500, height: 500 });
});
test('النسبة والأخطاء', () => {
  assert.deepEqual(targetSize(301, 200, { mode: 'percent', percent: 50 }), { width: 151, height: 100 });
  assert.ok(targetSize(10, 10, px).error);
  assert.ok(targetSize(10, 10, { ...px, width: 0 }).error);
  assert.ok(targetSize(10, 10, { mode: 'percent', percent: NaN }).error);
});
