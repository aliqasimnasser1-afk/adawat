import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today, gregText, hijriText, toHijri, WEEKDAYS, daysBetween } from '../../js/dates.js';
import { fmt } from '../../js/format.js';
import { addTo, addWorkdays } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'date', type: 'date', label: 'التاريخ', value: toISO(today()) },
    { id: 'dir', type: 'choice', label: 'العملية', options: [['1', 'بعد'], ['-1', 'قبل']] },
    { id: 'n', type: 'number', label: 'المدة', value: 30 },
    { id: 'unit', type: 'select', label: 'الوحدة', options: [['day', 'يوم'], ['work', 'يوم عمل (الأحد إلى الخميس)'], ['week', 'أسبوع'], ['month', 'شهر'], ['year', 'سنة']] },
  ],
  compute: ({ date, dir, n, unit }) => {
    const d = parseISO(date);
    if (!d) return { error: 'اختر تاريخًا صحيحًا.' };
    if (!Number.isInteger(n) || n < 0 || n > 20000 || (unit === 'year' && n > 500)) return { error: 'اكتب مدة بعدد صحيح ومعقول.' };
    const r = unit === 'work' ? addWorkdays(d, n * dir) : addTo(d, n * dir, unit);
    return { rows: [['التاريخ', gregText(r), { main: true }], ['اليوم', WEEKDAYS[r.getUTCDay()]], ['بالهجري', hijriText(toHijri(r))], ['بالأيام', fmt(Math.abs(daysBetween(d, r)))]] };
  },
});
