import { DAY_MS, daysBetween } from '../../js/dates.js';

/** قاعدة نيغيل: 280 يومًا من أول يوم في آخر دورة، وتُعدّل حسب طول الدورة */
export function dueDate(lastPeriod, now, cycle = 28) {
  const start = new Date(lastPeriod.getTime() + (cycle - 28) * DAY_MS);
  const due = new Date(start.getTime() + 280 * DAY_MS);
  const passed = daysBetween(start, now);
  return { due, passed, week: Math.floor(passed / 7), day: passed % 7, left: 280 - passed, third: passed < 98 ? 1 : passed < 196 ? 2 : 3 };
}
