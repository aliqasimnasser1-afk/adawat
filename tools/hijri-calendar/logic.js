import { fromHijri, daysBetween, DAY_MS } from '../../js/dates.js';

export function shiftMonth({ y, m }, n) {
  const t = y * 12 + m - 1 + n;
  return { y: Math.floor(t / 12), m: (t % 12) + 1 };
}
/** يرجع أيام الشهر مع عدد الخانات الفارغة قبل أول يوم (الأسبوع يبدأ الأحد) */
export function hijriMonth({ y, m }) {
  const first = fromHijri(y, m, 1);
  const next = shiftMonth({ y, m }, 1);
  const length = daysBetween(first, fromHijri(next.y, next.m, 1));
  return { offset: first.getUTCDay(), days: Array.from({ length }, (_, i) => ({ d: i + 1, date: new Date(first.getTime() + i * DAY_MS) })) };
}
