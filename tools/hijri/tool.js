import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today, toHijri, hijriText, gregText, HIJRI_MONTHS, WEEKDAYS } from '../../js/dates.js';
import { hijriToGregorian, gregorianToHijri } from './logic.js';
import { t } from '../../js/i18n.js';

const is = (m) => (v) => v.mode === m;

export default function mount(root) {
  const now = toHijri(today());
  calculator(root, {
    specs: [
      { id: 'mode', type: 'choice', label: t('الاتجاه'), options: [['g', t('ميلادي إلى هجري')], ['h', t('هجري إلى ميلادي')]] },
      { id: 'date', type: 'date', label: t('التاريخ الميلادي'), value: toISO(today()), when: is('g') },
      { id: 'd', type: 'number', label: t('اليوم'), value: String(now.d), when: is('h') },
      { id: 'm', type: 'select', label: t('الشهر'), value: now.m, options: HIJRI_MONTHS.map((n, i) => [i + 1, `${i + 1} - ${n}`]), when: is('h') },
      { id: 'y', type: 'number', label: t('السنة الهجرية'), value: String(now.y), when: is('h') },
    ],
    compute: (v) => {
      if (v.mode === 'g') {
        const date = parseISO(v.date);
        if (!date) return { error: t('اختر تاريخًا صحيحًا.') };
        const { error, hijri } = gregorianToHijri(date);
        return error ? { error } : { rows: [[t('التاريخ الهجري'), hijriText(hijri), { main: true }], [t('بالأرقام'), `${hijri.y}/${hijri.m}/${hijri.d}`], [t('اليوم'), WEEKDAYS[date.getUTCDay()]]] };
      }
      const { error, date } = hijriToGregorian(v.y, Number(v.m), v.d);
      return error ? { error } : { rows: [[t('التاريخ الميلادي'), gregText(date), { main: true }], [t('بالأرقام'), toISO(date)], [t('اليوم'), WEEKDAYS[date.getUTCDay()]]] };
    },
    note: t('التحويل حسب تقويم أم القرى. بداية رمضان وشوال وذي الحجة تُعتمد رسميًا بالرؤية وقد تختلف يومًا.'),
  });
}
