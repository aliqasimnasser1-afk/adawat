import { isEn } from '../../js/i18n.js';

/** يقبل الثواني أو المللي ثانية ويميز بينها من طول الرقم */
export function fromUnix(n) {
  const ms = Math.abs(n) >= 1e11 ? n : n * 1000;
  const d = new Date(ms);
  return Number.isNaN(d.getTime()) ? null : { date: d, unit: ms === n ? 'ms' : 's' };
}
export const toUnix = (date) => Math.floor(date.getTime() / 1000);
export function ago(date, now) {
  const s = Math.round((date - now) / 1000);
  const f = new Intl.RelativeTimeFormat(isEn ? 'en' : 'ar-u-nu-latn', { numeric: 'auto' });
  for (const [unit, size] of [['year', 31557600], ['month', 2629800], ['day', 86400], ['hour', 3600], ['minute', 60]]) if (Math.abs(s) >= size) return f.format(Math.trunc(s / size), unit);
  return f.format(s, 'second');
}
