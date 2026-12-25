import { round } from '../../js/format.js';
import { t } from '../../js/i18n.js';

const LEVELS = [[18.5, t('أقل من الطبيعي')], [25, t('طبيعي')], [30, t('زيادة في الوزن')], [Infinity, t('سمنة')]];

export function bmi(kg, cm) {
  const m2 = (cm / 100) ** 2;
  const value = kg / m2;
  return { value: round(value, 1), level: LEVELS.find(([max]) => value < max)[1], min: round(18.5 * m2, 1), max: round(24.9 * m2, 1) };
}
