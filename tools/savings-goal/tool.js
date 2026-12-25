import { calculator } from '../../js/ui.js';
import { money, plural, MONTH } from '../../js/format.js';
import { addMonths, today, gregText } from '../../js/dates.js';
import { monthlyFor, monthsFor } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('أريد معرفة'), options: [['monthly', t('المبلغ الشهري')], ['months', t('المدة')]] },
    { id: 'target', type: 'number', label: t('المبلغ المطلوب') },
    { id: 'start', type: 'number', label: t('الموجود الآن'), value: 0 },
    { id: 'months', type: 'number', label: t('المدة بالأشهر'), value: 12, when: (v) => v.mode === 'monthly' },
    { id: 'monthly', type: 'number', label: t('ادخارك الشهري'), when: (v) => v.mode === 'months' },
  ],
  compute: (v) => {
    if (v.target <= 0 || v.start < 0) return { error: t('اكتب مبلغًا أكبر من صفر.') };
    if (v.start >= v.target) return { rows: [[t('النتيجة'), t('وصلت إلى هدفك'), { main: true }]] };
    if (v.mode === 'monthly') {
      if (!Number.isInteger(v.months) || v.months < 1 || v.months > 1200) return { error: t('اكتب عدد أشهر صحيحًا.') };
      const m = monthlyFor(v);
      return { rows: [[t('ادخر كل شهر'), money(m), { main: true }], [t('يعادل كل يوم'), money((m * 12) / 365)], [t('المتبقي على الهدف'), money(v.target - v.start)], [t('تصل إليه في'), gregText(addMonths(today(), v.months))]] };
    }
    if (v.monthly <= 0) return { error: t('اكتب ادخارًا شهريًا أكبر من صفر.') };
    const n = monthsFor(v);
    if (n > 1200) return { error: t('المدة أطول من 100 سنة. زد المبلغ الشهري.') };
    return { rows: [[t('المدة'), plural(n, MONTH), { main: true }], [t('تصل إليه في'), gregText(addMonths(today(), n))], [t('المتبقي على الهدف'), money(v.target - v.start)]] };
  },
});
