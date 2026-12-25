import { calculator } from '../../js/ui.js';
import { parseISO, today, WEEKDAYS, hijriText, toHijri } from '../../js/dates.js';
import { fmt, plural, DAY, MONTH, YEAR } from '../../js/format.js';
import { age } from './logic.js';

export default (root) => calculator(root, {
  idle: 'اختر تاريخ الميلاد ويظهر العمر هنا.',
  specs: [{ id: 'birth', type: 'date', label: 'تاريخ الميلاد' }],
  compute: ({ birth }) => {
    const d = parseISO(birth);
    const now = today();
    if (!d || d.getUTCFullYear() < 1900) return { error: 'اختر تاريخًا من سنة 1900 وما بعدها.' };
    if (d > now) return { error: 'تاريخ الميلاد بعد تاريخ اليوم. تأكد من السنة.' };
    const a = age(d, now);
    const full = [[a.years, YEAR], [a.months, MONTH], [a.days, DAY]].filter(([n]) => n).map(([n, w]) => plural(n, w)).join(' و');
    return { rows: [
      ['العمر', full || 'وُلد اليوم', { main: true }],
      ['العمر بالهجري', a.hijriYears ? plural(a.hijriYears, YEAR) : 'أقل من سنة'],
      ['يوم الميلاد', WEEKDAYS[a.weekday]],
      ['الميلاد بالهجري', hijriText(toHijri(d))],
      ['مجموع الأيام', fmt(a.totalDays)],
      ['الميلاد القادم', a.untilNext === 0 ? 'اليوم' : `بعد ${plural(a.untilNext, ['يوم', 'يومين', 'أيام', 'يومًا'])}`],
    ] };
  },
});
