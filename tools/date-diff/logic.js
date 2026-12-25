import { diffYMD, daysBetween } from '../../js/dates.js';

/** أيام العمل من الأحد إلى الخميس، من البداية حتى ما قبل النهاية */
export function workDays(a, b) {
  const total = daysBetween(a, b);
  const start = a.getUTCDay();
  let n = Math.floor(total / 7) * 5;
  for (let i = 0; i < total % 7; i++) if ((start + i) % 7 < 5) n++;
  return n;
}

export function dateDiff(x, y, inclusive = false) {
  const [a, b0] = x <= y ? [x, y] : [y, x];
  const b = inclusive ? new Date(+b0 + 86400000) : b0;
  return { days: daysBetween(a, b), ymd: diffYMD(a, b), work: workDays(a, b) };
}
