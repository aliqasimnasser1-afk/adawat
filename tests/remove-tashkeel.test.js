import test from 'node:test';
import assert from 'node:assert/strict';
import { removeTashkeel } from '../tools/remove-tashkeel/logic.js';

test('يحذف الحركات والتطويل', () => {
  assert.equal(removeTashkeel('السَّـــلامُ عَلَيْكُمْ'), 'السلام عليكم');
  assert.equal(removeTashkeel('هٰذا كِتابٌ'), 'هذا كتاب');
});
test('لا يغيّر الهمزات إلا عند الطلب', () => {
  assert.equal(removeTashkeel('أُسرة إلى'), 'أسرة إلى');
  assert.equal(removeTashkeel('أُسرة إلى', { hamza: true, taa: true, yaa: true }), 'اسره الي');
});
