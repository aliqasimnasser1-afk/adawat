import { addMonths, DAY_MS } from '../../js/dates.js';

export function addTo(date, amount, unit) {
  if (unit === 'month') return addMonths(date, amount);
  if (unit === 'year') return addMonths(date, amount * 12);
  return new Date(date.getTime() + amount * (unit === 'week' ? 7 : 1) * DAY_MS);
}
/** يتجاوز الجمعة والسبت */
export function addWorkdays(date, amount) {
  const step = Math.sign(amount);
  let d = date;
  for (let left = Math.abs(amount); left > 0;) {
    d = new Date(d.getTime() + step * DAY_MS);
    if (d.getUTCDay() < 5) left--;
  }
  return d;
}
