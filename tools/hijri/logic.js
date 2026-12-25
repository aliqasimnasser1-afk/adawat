import { fromHijri, toHijri, utc } from '../../js/dates.js';
import { t } from '../../js/i18n.js';

// جداول أم القرى في المتصفحات دقيقة ضمن هذا المدى
export const MIN_YEAR = 1318;
export const MAX_YEAR = 1500;

export function hijriToGregorian(y, m, d) {
  if (y < MIN_YEAR || y > MAX_YEAR) return { error: t`السنة الهجرية بين ${MIN_YEAR} و${MAX_YEAR}.` };
  if (!Number.isInteger(y) || !Number.isInteger(d) || d < 1 || d > 30) return { error: t('اليوم رقم من 1 إلى 30.') };
  const date = fromHijri(y, m, d);
  return date ? { date } : { error: t('هذا الشهر 29 يومًا فقط في تقويم أم القرى.') };
}

export function gregorianToHijri(date) {
  if (date < utc(1900, 5, 1) || date > utc(2077, 11, 16)) return { error: t('اختر تاريخًا بين مايو 1900 ونوفمبر 2077.') };
  return { hijri: toHijri(date) };
}
