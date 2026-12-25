import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { vat } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'السعر الذي عندك', options: [['add', 'قبل الضريبة'], ['extract', 'شامل الضريبة']] },
    { id: 'amount', type: 'number', label: 'السعر', placeholder: '100' },
    { id: 'rate', type: 'number', label: 'نسبة الضريبة', value: '15', suffix: '%', hint: 'النسبة الأساسية في السعودية 15%.' },
  ],
  compute: ({ mode, amount, rate }) => {
    if (amount < 0 || rate < 0) return { error: 'اكتب أرقامًا موجبة.' };
    const r = vat(amount, rate, mode);
    const total = ['السعر شامل الضريبة', money(r.total)];
    const base = ['السعر قبل الضريبة', money(r.base)];
    const [main, other] = mode === 'add' ? [total, base] : [base, total];
    return { rows: [[...main, { main: true }], ['قيمة الضريبة', money(r.tax)], other] };
  },
});
