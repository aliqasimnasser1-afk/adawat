import test from 'node:test';
import assert from 'node:assert/strict';
import { joinLines, splitLine } from '../tools/join-lines/logic.js';

test('الدمج مع علامات التنصيص', () => assert.equal(joinLines('أ\n\n ب ', { sep: '، ', quote: '"' }), '"أ"، "ب"'));
test('التقسيم يتجاهل المسافات حول الفاصل', () => {
  assert.equal(splitLine('a,b , c,,', { sep: ', ' }), 'a\nb\nc');
  assert.equal(splitLine('أ  ب', { sep: ' ' }), 'أ\nب');
});
