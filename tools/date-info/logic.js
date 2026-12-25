import { utc, daysBetween, DAY_MS } from '../../js/dates.js';

export const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
export function isoWeek(d) {
  const thursday = new Date(d.getTime() + (4 - (d.getUTCDay() || 7)) * DAY_MS);
  const year = thursday.getUTCFullYear();
  return { year, week: Math.floor(daysBetween(utc(year, 1, 1), thursday) / 7) + 1 };
}
export function dateInfo(d) {
  const y = d.getUTCFullYear();
  const dayOfYear = daysBetween(utc(y, 1, 1), d) + 1;
  return { weekday: d.getUTCDay(), dayOfYear, left: (isLeap(y) ? 366 : 365) - dayOfYear, quarter: Math.floor(d.getUTCMonth() / 3) + 1, leap: isLeap(y), ...isoWeek(d) };
}
