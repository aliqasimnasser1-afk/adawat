import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../tools/slugify/logic.js';

test('عنوان عربي', () => assert.equal(slugify('أفضل 10 أماكن، في المدينة!'), 'أفضل-10-أماكن-في-المدينة'));
test('عنوان إنجليزي بحروف مميزة', () => assert.equal(slugify("  Crème & Café's  "), 'creme-و-cafes'));
test('بدون عربية وبفاصل آخر', () => assert.equal(slugify('دليل React & Vue', { sep: '_', arabic: false }), 'react_and_vue'));
