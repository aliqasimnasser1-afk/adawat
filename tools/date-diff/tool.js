import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today } from '../../js/dates.js';
import { fmt, plural, DAY, WEEK, MONTH, YEAR } from '../../js/format.js';
import { dateDiff } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  idle: t('اختر التاريخين وتظهر المدة هنا.'),
  specs: [
    { id: 'from', type: 'date', label: t('من'), value: toISO(today()) },
    { id: 'to', type: 'date', label: t('إلى') },
    { id: 'inclusive', type: 'check', label: t('احسب اليوم الأخير ضمن المدة') },
  ],
  compute: ({ from, to, inclusive }) => {
    const a = parseISO(from);
    const b = parseISO(to);
    if (!a || !b) return { error: t('اختر تاريخين صحيحين.') };
    const r = dateDiff(a, b, inclusive);
    if (!r.days) return { rows: [[t('المدة'), t('نفس اليوم'), { main: true }]] };
    const weeks = Math.floor(r.days / 7);
    const rest = r.days % 7;
    const join = (list) => list.filter(([n]) => n).map(([n, w]) => plural(n, w)).join(t(' و'));
    return { rows: [
      [t('المدة'), plural(r.days, DAY), { main: true }],
      [t('بالتفصيل'), join([[r.ymd.years, YEAR], [r.ymd.months, MONTH], [r.ymd.days, DAY]])],
      [t('بالأسابيع'), join([[weeks, WEEK], [rest, DAY]])],
      [t('أيام العمل'), fmt(r.work)],
    ] };
  },
  note: t('أيام العمل من الأحد إلى الخميس، ولا تستثني الإجازات الرسمية.'),
});
