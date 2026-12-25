import test from 'node:test';
import assert from 'node:assert/strict';
import { parseColor, toHex, toHsl, contrast } from '../tools/color/logic.js';

test('قراءة الصيغ', () => {
  assert.deepEqual(parseColor('#FFF'), [255, 255, 255]);
  assert.deepEqual(parseColor('1d3fbb'), [29, 63, 187]);
  assert.deepEqual(parseColor('rgb(29, 63, 187)'), [29, 63, 187]);
  for (const bad of ['', '#12', 'rgb(1,2,300)', 'blue']) assert.equal(parseColor(bad), null);
});
test('التحويل', () => {
  assert.equal(toHex([29, 63, 187]), '#1d3fbb');
  assert.deepEqual(toHsl([255, 0, 0]), [0, 100, 50]);
  assert.deepEqual(toHsl([128, 128, 128]), [0, 0, 50]);
  assert.deepEqual(toHsl([0, 0, 255]), [240, 100, 50]);
});
test('التباين حسب WCAG', () => {
  assert.equal(contrast([0, 0, 0], [255, 255, 255]), 21);
  assert.equal(contrast([119, 119, 119], [255, 255, 255]).toFixed(2), '4.48');
});
