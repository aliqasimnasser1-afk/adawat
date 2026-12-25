import { calculator } from '../../js/ui.js';
import { parseISO, today, WEEKDAYS, hijriText, toHijri } from '../../js/dates.js';
import { fmt, plural, DAY, MONTH, YEAR } from '../../js/format.js';
import { age } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  idle: t('اختر تاريخ الميلاد ويظهر العمر هنا.'),
  specs: [{ id: 'birth', type: 'date', label: t('تاريخ الميلاد') }],
  compute: ({ birth }) => {
    const d = parseISO(birth);
    const now = today();
    if (!d || d.getUTCFullYear() < 1900) return { error: t('اختر تاريخًا من سنة 1900 وما بعدها.') };
    if (d > now) return { error: t('تاريخ الميلاد بعد تاريخ اليوم. تأكد من السنة.') };
    const a = age(d, now);
    const full = [[a.years, YEAR], [a.months, MONTH], [a.days, DAY]].filter(([n]) => n).map(([n, w]) => plural(n, w)).join(t(' و'));
    return { rows: [
      [t('العمر'), full || t('وُلد اليوم'), { main: true }],
      [t('العمر بالهجري'), a.hijriYears ? plural(a.hijriYears, YEAR) : t('أقل من سنة')],
      [t('يوم الميلاد'), WEEKDAYS[a.weekday]],
      [t('الميلاد بالهجري'), hijriText(toHijri(d))],
      [t('مجموع الأيام'), fmt(a.totalDays)],
      [t('الميلاد القادم'), a.untilNext === 0 ? t('اليوم', 'Today') : t`بعد ${plural(a.untilNext, [t('يوم'), t('يومين'), t('أيام'), t('يومًا')])}`],
    ] };
  },
});
