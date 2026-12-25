import test from 'node:test';
import assert from 'node:assert/strict';
import { bmi } from '../tools/bmi/logic.js';

test('الحساب والتصنيف', () => {
  assert.deepEqual(bmi(70, 175), { value: 22.9, level: 'طبيعي', min: 56.7, max: 76.3 });
  assert.equal(bmi(50, 175).level, 'أقل من الطبيعي');
  assert.equal(bmi(80, 175).level, 'زيادة في الوزن');
  assert.equal(bmi(100, 175).level, 'سمنة');
});
