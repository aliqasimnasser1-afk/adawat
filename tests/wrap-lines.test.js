import test from 'node:test';
import assert from 'node:assert/strict';
import { wrapLines } from '../tools/wrap-lines/logic.js';

test('يضيف في البداية والنهاية', () => assert.equal(wrapLines('أ\n\nب', { before: '- ', after: '؛' }), '- أ؛\n\n- ب؛'));
test('يشمل الأسطر الفارغة عند الطلب', () => assert.equal(wrapLines('أ\n', { before: '>', skipBlank: false }), '>أ\n>'));
