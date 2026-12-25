import test from 'node:test';
import assert from 'node:assert/strict';
import { numberLines } from '../tools/number-lines/logic.js';

test('يتجاهل الأسطر الفارغة ويكمل العد', () => assert.equal(numberLines('أ\n\nب'), '1. أ\n\n2. ب'));
test('أرقام عربية وبداية مختلفة', () => assert.equal(numberLines('أ\nب', { start: 9, style: ') ', digits: 'arabic' }), '٩) أ\n١٠) ب'));
