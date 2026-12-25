import { t } from '../../js/i18n.js';
export const GRADES = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'];
const POINTS = { 5: [5, 4.75, 4.5, 4, 3.5, 3, 2.5, 2, 1], 4: [4, 3.75, 3.5, 3, 2.5, 2, 1.5, 1, 0] };
export const points = (grade, scale) => POINTS[scale][GRADES.indexOf(grade)];

/** courses: [{ hours, grade }]، والسابق: معدله وساعاته */
export function gpa(courses, scale, old = { gpa: 0, hours: 0 }) {
  const hours = courses.reduce((n, c) => n + c.hours, 0);
  const sum = courses.reduce((n, c) => n + c.hours * points(c.grade, scale), 0);
  const all = hours + old.hours;
  return { hours, sum, term: hours ? sum / hours : 0, total: all ? (sum + old.gpa * old.hours) / all : 0, all };
}
export function rating(value, scale) {
  const v = scale === 5 ? value : value + 1;
  return v >= 4.5 ? t('ممتاز') : v >= 3.75 ? t('جيد جدًا') : v >= 2.75 ? t('جيد') : v >= 2 ? t('مقبول') : t('ضعيف');
}
