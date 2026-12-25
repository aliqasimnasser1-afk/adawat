import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today, gregText, hijriText, toHijri, WEEKDAYS, daysBetween } from '../../js/dates.js';
import { fmt } from '../../js/format.js';
import { addTo, addWorkdays } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'date', type: 'date', label: t('التاريخ'), value: toISO(today()) },
    { id: 'dir', type: 'choice', label: t('العملية'), options: [['1', t('بعد')], ['-1', t('قبل')]] },
    { id: 'n', type: 'number', label: t('المدة'), value: 30 },
    { id: 'unit', type: 'select', label: t('الوحدة'), options: [['day', t('يوم', 'days')], ['work', t('يوم عمل (الأحد إلى الخميس)')], ['week', t('أسبوع', 'weeks')], ['month', t('شهر', 'months')], ['year', t('سنة', 'years')]] },
  ],
  compute: ({ date, dir, n, unit }) => {
    const d = parseISO(date);
    if (!d) return { error: t('اختر تاريخًا صحيحًا.') };
    if (!Number.isInteger(n) || n < 0 || n > 20000 || (unit === 'year' && n > 500)) return { error: t('اكتب مدة بعدد صحيح ومعقول.') };
    const r = unit === 'work' ? addWorkdays(d, n * dir) : addTo(d, n * dir, unit);
    return { rows: [[t('التاريخ'), gregText(r), { main: true }], [t('اليوم'), WEEKDAYS[r.getUTCDay()]], [t('بالهجري'), hijriText(toHijri(r))], [t('بالأيام'), fmt(Math.abs(daysBetween(d, r)))]] };
  },
});
