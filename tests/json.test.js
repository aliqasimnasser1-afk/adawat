import test from 'node:test';
import assert from 'node:assert/strict';
import { formatJson, errorPlace } from '../tools/json/logic.js';

test('التنسيق والضغط', () => {
  assert.equal(formatJson('{"أ":[1,2]}', '2').text, '{\n  "أ": [\n    1,\n    2\n  ]\n}');
  assert.equal(formatJson('{ "a" : 1 }', 'min').text, '{"a":1}');
  assert.equal(formatJson('[1]', 'tab').text, '[\n\t1\n]');
});
test('تحديد مكان الخطأ', () => {
  assert.match(formatJson('{\n  "a": 1,\n  b: 2\n}', '2').error, /السطر 3/);
  assert.match(formatJson('{"a": [1, 2', '2').error, /السطر 1/);
});
test('رسائل فايرفوكس وكروم', () => {
  assert.deepEqual(errorPlace(new Error('JSON.parse: bad at line 4 column 7 of the JSON data'), ''), { line: 4, col: 7 });
  assert.deepEqual(errorPlace(new Error('Unexpected token at position 5'), 'ab\ncdef'), { line: 2, col: 3 });
  assert.equal(errorPlace(new Error('unknown'), ''), null);
});
