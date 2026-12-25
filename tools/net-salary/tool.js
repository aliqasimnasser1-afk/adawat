import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { netSalary } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'basic', type: 'number', label: t('الراتب الأساسي') },
    { id: 'housing', type: 'number', label: t('بدل السكن'), value: 0 },
    { id: 'other', type: 'number', label: t('بدلات أخرى'), value: 0, hint: t('النقل والاتصال وغيرها') },
    { id: 'rate', type: 'number', label: t('نسبة التأمينات'), value: 9.75, suffix: '%', hint: t('اكتب 0 لغير السعودي') },
    { id: 'deductions', type: 'number', label: t('خصومات أخرى'), value: 0 },
  ],
  compute: (v) => {
    if (v.basic <= 0 || Object.values(v).some((n) => n < 0) || v.rate > 100) return { error: t('تأكد أن القيم موجبة والنسبة صحيحة.') };
    const r = netSalary(v);
    return { rows: [[t('صافي الراتب'), money(r.net), { main: true }], [t('إجمالي الراتب'), money(r.gross)], [t('خصم التأمينات'), money(r.insurance)], [t('الأجر الخاضع للتأمينات'), money(r.base)], [t('صافي السنة'), money(r.net * 12)]] };
  },
  note: t('النسبة 9.75% للمشترك السعودي في النظام السابق، والمشتركون الجدد نسبتهم أعلى وتزيد تدريجيًا. راجع نسبتك في التأمينات وعدّلها.'),
});
