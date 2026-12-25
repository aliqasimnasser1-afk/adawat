import test from 'node:test';
import assert from 'node:assert/strict';
import { fixKeyboard } from '../tools/keyboard-fix/logic.js';

test('عربي كُتب والكيبورد إنجليزي', () => assert.deepEqual(fixKeyboard('hgsghl ugd;l'), { text: 'السلام عليكم', to: 'ar' }));
test('إنجليزي كُتب والكيبورد عربي', () => {
  assert.equal(fixKeyboard('اثممخ').text, 'hello');
  assert.equal(fixKeyboard('مهلاف').text, 'light');
  assert.equal(fixKeyboard('شلاخعف').text, 'about');
});
test('الهمزات', () => assert.equal(fixKeyboard('Hpl]').text, 'أحمد'));
