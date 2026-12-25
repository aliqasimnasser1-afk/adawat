import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { installments } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'amount', type: 'number', label: 'مبلغ التمويل', placeholder: '50000' },
    { id: 'rate', type: 'number', label: 'النسبة السنوية', suffix: '%', placeholder: '5' },
    { id: 'months', type: 'number', label: 'المدة', suffix: 'شهر', placeholder: '60' },
    { id: 'type', type: 'choice', label: 'نوع النسبة', options: [['reducing', 'متناقصة'], ['flat', 'ثابتة']] },
  ],
  compute: ({ amount, rate, months, type }) => {
    if (amount <= 0 || rate < 0) return { error: 'اكتب مبلغًا أكبر من صفر ونسبة لا تقل عن صفر.' };
    if (!Number.isInteger(months) || months < 1 || months > 600) return { error: 'المدة عدد صحيح من 1 إلى 600 شهر.' };
    const r = installments(amount, rate, months, type);
    return { rows: [['القسط الشهري', money(r.monthly), { main: true }], ['إجمالي السداد', money(r.total)], ['تكلفة التمويل', money(r.profit)]] };
  },
  note: 'النتيجة تقديرية ولا تشمل الرسوم الإدارية والتأمين. المتناقصة تُحسب على المبلغ المتبقي، والثابتة على كامل المبلغ طول المدة.',
});
