import test from 'node:test';
import assert from 'node:assert/strict';
import { lorem } from '../tools/lorem/logic.js';

test('عدد الفقرات والجمل', () => {
  const p = lorem({ paragraphs: 5, sentences: 3 }).split('\n\n');
  assert.equal(p.length, 5);
  assert.ok(p.every((x) => x.split('. ').length === 3 && x.endsWith('.')));
});
test('لا يكرر جملة قبل نفاد البقية', () => {
  const s = lorem({ paragraphs: 1, sentences: 12 }).slice(0, -1).split('. ');
  assert.equal(new Set(s).size, 12);
});
