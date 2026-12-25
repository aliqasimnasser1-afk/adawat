import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { installments } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'amount', type: 'number', label: t('مبلغ التمويل'), placeholder: '50000' },
    { id: 'rate', type: 'number', label: t('النسبة السنوية'), suffix: '%', placeholder: '5' },
    { id: 'months', type: 'number', label: t('المدة'), suffix: t('شهر'), placeholder: '60' },
    { id: 'type', type: 'choice', label: t('نوع النسبة'), options: [['reducing', t('متناقصة')], ['flat', t('ثابتة')]] },
  ],
  compute: ({ amount, rate, months, type }) => {
    if (amount <= 0 || rate < 0) return { error: t('اكتب مبلغًا أكبر من صفر ونسبة لا تقل عن صفر.') };
    if (!Number.isInteger(months) || months < 1 || months > 600) return { error: t('المدة عدد صحيح من 1 إلى 600 شهر.') };
    const r = installments(amount, rate, months, type);
    return { rows: [[t('القسط الشهري'), money(r.monthly), { main: true }], [t('إجمالي السداد'), money(r.total)], [t('تكلفة التمويل'), money(r.profit)]] };
  },
  note: t('النتيجة تقديرية ولا تشمل الرسوم الإدارية والتأمين. المتناقصة تُحسب على المبلغ المتبقي، والثابتة على كامل المبلغ طول المدة.'),
});
