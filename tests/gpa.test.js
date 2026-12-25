import test from 'node:test';
import assert from 'node:assert/strict';
import { gpa, rating } from '../tools/gpa/logic.js';

const courses = [{ hours: 3, grade: 'A+' }, { hours: 3, grade: 'B' }, { hours: 2, grade: 'C' }];
test('الفصلي من 5 ومن 4', () => {
  assert.equal(gpa(courses, 5).term, (15 + 12 + 6) / 8);
  assert.equal(gpa(courses, 4).term, (12 + 9 + 4) / 8);
});
test('التراكمي مع السابق', () => assert.equal(gpa([{ hours: 10, grade: 'A+' }], 5, { gpa: 4, hours: 10 }).total, 4.5));
test('التقدير', () => assert.deepEqual([rating(4.6, 5), rating(3.5, 4), rating(2, 5)], ['ممتاز', 'ممتاز', 'مقبول']));
