import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today } from '../../js/dates.js';
import { fmt, plural, DAY, WEEK, MONTH, YEAR } from '../../js/format.js';
import { dateDiff } from './logic.js';

export default (root) => calculator(root, {
  idle: 'اختر التاريخين وتظهر المدة هنا.',
  specs: [
    { id: 'from', type: 'date', label: 'من', value: toISO(today()) },
    { id: 'to', type: 'date', label: 'إلى' },
    { id: 'inclusive', type: 'check', label: 'احسب اليوم الأخير ضمن المدة' },
  ],
  compute: ({ from, to, inclusive }) => {
    const a = parseISO(from);
    const b = parseISO(to);
    if (!a || !b) return { error: 'اختر تاريخين صحيحين.' };
    const r = dateDiff(a, b, inclusive);
    if (!r.days) return { rows: [['المدة', 'نفس اليوم', { main: true }]] };
    const weeks = Math.floor(r.days / 7);
    const rest = r.days % 7;
    const join = (list) => list.filter(([n]) => n).map(([n, w]) => plural(n, w)).join(' و');
    return { rows: [
      ['المدة', plural(r.days, DAY), { main: true }],
      ['بالتفصيل', join([[r.ymd.years, YEAR], [r.ymd.months, MONTH], [r.ymd.days, DAY]])],
      ['بالأسابيع', join([[weeks, WEEK], [rest, DAY]])],
      ['أيام العمل', fmt(r.work)],
    ] };
  },
  note: 'أيام العمل من الأحد إلى الخميس، ولا تستثني الإجازات الرسمية.',
});
