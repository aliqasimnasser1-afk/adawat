import test from 'node:test';
import assert from 'node:assert/strict';
import { extract } from '../tools/extract-data/logic.js';

const text = 'راسلنا info@example.com أو (https://example.com/a?b=1). جوال: 055 123 4567، ٠٥٥١٢٣٤٥٦٧ #عرض_اليوم @shop_1 السعر 1,250.50';
test('الروابط والإيميلات', () => {
  assert.deepEqual(extract(text, 'links'), ['https://example.com/a?b=1']);
  assert.deepEqual(extract(text, 'emails'), ['info@example.com']);
});
test('الجوال بالأرقام العربية وبدون تكرار', () => assert.deepEqual(extract(text, 'phones'), ['0551234567']));
test('الهاشتاق والحسابات لا تشمل الإيميل', () => {
  assert.deepEqual(extract(text, 'hashtags'), ['#عرض_اليوم']);
  assert.deepEqual(extract(text, 'mentions'), ['@shop_1']);
});
test('الأرقام', () => assert.ok(extract(text, 'numbers').includes('1,250.50')));
