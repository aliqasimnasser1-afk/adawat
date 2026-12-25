import test from 'node:test';
import assert from 'node:assert/strict';
import { convertDigits } from '../tools/arabic-digits/logic.js';

test('يحول في الاتجاهين مع الفواصل', () => {
  assert.equal(convertDigits('السعر ١٬٢٥٠٫٥ ريال', 'latin'), 'السعر 1,250.5 ريال');
  assert.equal(convertDigits('السعر 1,250.5 ريال', 'arabic'), 'السعر ١٬٢٥٠٫٥ ريال');
});
test('لا يلمس نقاط الإصدارات والعناوين', () => {
  assert.equal(convertDigits('192.168.1.1', 'arabic'), '١٩٢.١٦٨.١.١');
});
test('يدعم الأرقام الفارسية', () => {
  assert.equal(convertDigits('۴۵۶', 'latin'), '456');
  assert.equal(convertDigits('456', 'persian'), '۴۵۶');
});
