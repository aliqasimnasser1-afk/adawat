import test from 'node:test';
import assert from 'node:assert/strict';
import { toHtml } from '../tools/markdown/logic.js';

test('العناصر الأساسية', () => {
  assert.equal(toHtml('# مرحبا\n\nنص **مهم** و*مائل*'), '<h1>مرحبا</h1>\n<p>نص <strong>مهم</strong> و<em>مائل</em></p>');
  assert.equal(toHtml('- أ\n- ب'), '<ul><li>أ</li><li>ب</li></ul>');
  assert.match(toHtml('| a | b |\n|---|---|\n| 1 | 2 |'), /<th>a<\/th>.*<td>2<\/td>/);
});
test('الكود لا يُنسّق', () => assert.equal(toHtml('`**x**`'), '<p><code>**x**</code></p>'));
test('يمنع HTML والروابط الخطرة', () => {
  assert.ok(!toHtml('<img src=x onerror=alert(1)>').includes('<img'));
  assert.match(toHtml('[x](javascript:alert)'), /href="#"/);
  assert.ok(!toHtml('![a" onerror="x](https://e.com/i.png)').includes('" onerror="'));
});
