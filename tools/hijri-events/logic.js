import { fromHijri, toHijri, daysBetween } from '../../js/dates.js';

export const EVENTS = [['رأس السنة الهجرية', 1, 1], ['يوم عاشوراء', 1, 10], ['أول رمضان', 9, 1], ['عيد الفطر', 10, 1], ['يوم عرفة', 12, 9], ['عيد الأضحى', 12, 10]];

/** أقرب موعد قادم لكل مناسبة، مرتبة بالأقرب */
export function upcoming(now) {
  const { y } = toHijri(now);
  return EVENTS.map(([name, m, d]) => {
    let year = y;
    let date = fromHijri(year, m, d);
    if (date < now) date = fromHijri(++year, m, d);
    return { name, hijri: { y: year, m, d }, date, left: daysBetween(now, date) };
  }).sort((a, b) => a.left - b.left);
}
