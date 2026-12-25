import { diffYMD, daysBetween, addMonths, toHijri } from '../../js/dates.js';

export function age(birth, now) {
  const g = diffYMD(birth, now);
  const b = toHijri(birth);
  const n = toHijri(now);
  const hijriYears = n.y - b.y - (n.m < b.m || (n.m === b.m && n.d < b.d) ? 1 : 0);
  const thisYear = addMonths(birth, g.years * 12);
  const next = +thisYear === +now ? now : addMonths(birth, (g.years + 1) * 12);
  return { ...g, hijriYears, totalDays: daysBetween(birth, now), untilNext: daysBetween(now, next), weekday: birth.getUTCDay() };
}
