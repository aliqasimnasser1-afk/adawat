import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today, gregText, hijriText, toHijri, WEEKDAYS } from '../../js/dates.js';
import { plural, DAY } from '../../js/format.js';
import { dateInfo } from './logic.js';

export default (root) => calculator(root, {
  specs: [{ id: 'date', type: 'date', label: 'التاريخ', value: toISO(today()) }],
  compute: ({ date }) => {
    const d = parseISO(date);
    if (!d || d.getUTCFullYear() < 1900 || d.getUTCFullYear() > 2077) return { error: 'اختر تاريخًا بين 1900 و2077.' };
    const i = dateInfo(d);
    return { rows: [['اليوم', WEEKDAYS[i.weekday], { main: true }], ['الميلادي', gregText(d)], ['الهجري', hijriText(toHijri(d))], ['رقم الأسبوع (ISO)', i.week], ['اليوم في السنة', i.dayOfYear], ['الباقي من السنة', i.left ? plural(i.left, DAY) : 'هذا آخر يوم'], ['الربع', i.quarter], ['سنة كبيسة', i.leap ? 'نعم' : 'لا']] };
  },
});
