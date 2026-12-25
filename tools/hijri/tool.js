import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today, toHijri, hijriText, gregText, HIJRI_MONTHS, WEEKDAYS } from '../../js/dates.js';
import { hijriToGregorian, gregorianToHijri } from './logic.js';

const is = (m) => (v) => v.mode === m;

export default function mount(root) {
  const now = toHijri(today());
  calculator(root, {
    specs: [
      { id: 'mode', type: 'choice', label: 'الاتجاه', options: [['g', 'ميلادي إلى هجري'], ['h', 'هجري إلى ميلادي']] },
      { id: 'date', type: 'date', label: 'التاريخ الميلادي', value: toISO(today()), when: is('g') },
      { id: 'd', type: 'number', label: 'اليوم', value: String(now.d), when: is('h') },
      { id: 'm', type: 'select', label: 'الشهر', value: now.m, options: HIJRI_MONTHS.map((n, i) => [i + 1, `${i + 1} - ${n}`]), when: is('h') },
      { id: 'y', type: 'number', label: 'السنة الهجرية', value: String(now.y), when: is('h') },
    ],
    compute: (v) => {
      if (v.mode === 'g') {
        const date = parseISO(v.date);
        if (!date) return { error: 'اختر تاريخًا صحيحًا.' };
        const { error, hijri } = gregorianToHijri(date);
        return error ? { error } : { rows: [['التاريخ الهجري', hijriText(hijri), { main: true }], ['بالأرقام', `${hijri.y}/${hijri.m}/${hijri.d}`], ['اليوم', WEEKDAYS[date.getUTCDay()]]] };
      }
      const { error, date } = hijriToGregorian(v.y, Number(v.m), v.d);
      return error ? { error } : { rows: [['التاريخ الميلادي', gregText(date), { main: true }], ['بالأرقام', toISO(date)], ['اليوم', WEEKDAYS[date.getUTCDay()]]] };
    },
    note: 'التحويل حسب تقويم أم القرى. بداية رمضان وشوال وذي الحجة تُعتمد رسميًا بالرؤية وقد تختلف يومًا.',
  });
}
