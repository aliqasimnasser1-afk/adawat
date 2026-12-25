import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanText } from '../tools/clean-text/logic.js';

test('يحذف المسافات الزائدة والأسطر الفارغة', () => {
  assert.equal(cleanText('  أهلا    بك  \n\n\n  هنا ', { spaces: true, blank: true }), 'أهلا بك\nهنا');
});
test('يحذف الرموز المخفية', () => {
  assert.equal(cleanText('ا\u200Fب\u00A0ج\uFEFF', { hidden: true }), 'اب ج');
});
test('يصحح الترقيم بعد العربي فقط', () => {
  assert.equal(cleanText('كيف حالك ?أنا بخير , شكرا. ok, yes?', { punctuation: true }), 'كيف حالك؟ أنا بخير، شكرا. ok, yes?');
});
test('يحذف الروابط والإيموجي المركبة ويبقي الأرقام', () => {
  assert.equal(cleanText('زر https://a.com/x الآن 👨‍👩‍👧 👍🏽 5', { links: true, emoji: true, spaces: true }), 'زر الآن 5');
});
