import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { vat } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('السعر الذي عندك'), options: [['add', t('قبل الضريبة')], ['extract', t('شامل الضريبة')]] },
    { id: 'amount', type: 'number', label: t('السعر'), placeholder: '100' },
    { id: 'rate', type: 'number', label: t('نسبة الضريبة'), value: '15', suffix: '%', hint: t('النسبة الأساسية في السعودية 15%.') },
  ],
  compute: ({ mode, amount, rate }) => {
    if (amount < 0 || rate < 0) return { error: t('اكتب أرقامًا موجبة.') };
    const r = vat(amount, rate, mode);
    const total = [t('السعر شامل الضريبة'), money(r.total)];
    const base = [t('السعر قبل الضريبة'), money(r.base)];
    const [main, other] = mode === 'add' ? [total, base] : [base, total];
    return { rows: [[...main, { main: true }], [t('قيمة الضريبة'), money(r.tax)], other] };
  },
});
