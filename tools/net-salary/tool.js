import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { netSalary } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'basic', type: 'number', label: 'الراتب الأساسي' },
    { id: 'housing', type: 'number', label: 'بدل السكن', value: 0 },
    { id: 'other', type: 'number', label: 'بدلات أخرى', value: 0, hint: 'النقل والاتصال وغيرها' },
    { id: 'rate', type: 'number', label: 'نسبة التأمينات', value: 9.75, suffix: '%', hint: 'اكتب 0 لغير السعودي' },
    { id: 'deductions', type: 'number', label: 'خصومات أخرى', value: 0 },
  ],
  compute: (v) => {
    if (v.basic <= 0 || Object.values(v).some((n) => n < 0) || v.rate > 100) return { error: 'تأكد أن القيم موجبة والنسبة صحيحة.' };
    const r = netSalary(v);
    return { rows: [['صافي الراتب', money(r.net), { main: true }], ['إجمالي الراتب', money(r.gross)], ['خصم التأمينات', money(r.insurance)], ['الأجر الخاضع للتأمينات', money(r.base)], ['صافي السنة', money(r.net * 12)]] };
  },
  note: 'النسبة 9.75% للمشترك السعودي في النظام السابق، والمشتركون الجدد نسبتهم أعلى وتزيد تدريجيًا. راجع نسبتك في التأمينات وعدّلها.',
});
