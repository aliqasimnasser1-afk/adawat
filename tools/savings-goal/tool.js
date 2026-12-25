import { calculator } from '../../js/ui.js';
import { money, plural, MONTH } from '../../js/format.js';
import { addMonths, today, gregText } from '../../js/dates.js';
import { monthlyFor, monthsFor } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'أريد معرفة', options: [['monthly', 'المبلغ الشهري'], ['months', 'المدة']] },
    { id: 'target', type: 'number', label: 'المبلغ المطلوب' },
    { id: 'start', type: 'number', label: 'الموجود الآن', value: 0 },
    { id: 'months', type: 'number', label: 'المدة بالأشهر', value: 12, when: (v) => v.mode === 'monthly' },
    { id: 'monthly', type: 'number', label: 'ادخارك الشهري', when: (v) => v.mode === 'months' },
  ],
  compute: (v) => {
    if (v.target <= 0 || v.start < 0) return { error: 'اكتب مبلغًا أكبر من صفر.' };
    if (v.start >= v.target) return { rows: [['النتيجة', 'وصلت إلى هدفك', { main: true }]] };
    if (v.mode === 'monthly') {
      if (!Number.isInteger(v.months) || v.months < 1 || v.months > 1200) return { error: 'اكتب عدد أشهر صحيحًا.' };
      const m = monthlyFor(v);
      return { rows: [['ادخر كل شهر', money(m), { main: true }], ['يعادل كل يوم', money((m * 12) / 365)], ['المتبقي على الهدف', money(v.target - v.start)], ['تصل إليه في', gregText(addMonths(today(), v.months))]] };
    }
    if (v.monthly <= 0) return { error: 'اكتب ادخارًا شهريًا أكبر من صفر.' };
    const n = monthsFor(v);
    if (n > 1200) return { error: 'المدة أطول من 100 سنة. زد المبلغ الشهري.' };
    return { rows: [['المدة', plural(n, MONTH), { main: true }], ['تصل إليه في', gregText(addMonths(today(), n))], ['المتبقي على الهدف', money(v.target - v.start)]] };
  },
});
