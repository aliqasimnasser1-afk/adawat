import { round } from '../../js/format.js';

const LEVELS = [[18.5, 'أقل من الطبيعي'], [25, 'طبيعي'], [30, 'زيادة في الوزن'], [Infinity, 'سمنة']];

export function bmi(kg, cm) {
  const m2 = (cm / 100) ** 2;
  const value = kg / m2;
  return { value: round(value, 1), level: LEVELS.find(([max]) => value < max)[1], min: round(18.5 * m2, 1), max: round(24.9 * m2, 1) };
}
