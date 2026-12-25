import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { overtime } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'basic', type: 'number', label: 'الراتب الأساسي' },
    { id: 'allowances', type: 'number', label: 'البدلات الثابتة', value: 0 },
    { id: 'hours', type: 'number', label: 'الساعات الإضافية' },
    { id: 'dayHours', type: 'number', label: 'ساعات الدوام اليومية', value: 8 },
  ],
  compute: (v) => {
    if (v.basic <= 0 || v.allowances < 0 || v.hours < 0 || v.dayHours <= 0 || v.dayHours > 24) return { error: 'تأكد من الراتب وعدد الساعات.' };
    const r = overtime(v);
    return { rows: [['أجر العمل الإضافي', money(r.total), { main: true }], ['أجر الساعة العادية', money(r.hour)], ['أجر الساعة الإضافية', money(r.rate)]] };
  },
  note: 'حسب المادة 107 من نظام العمل السعودي: أجر الساعة زائد 50% من أجرها الأساسي، وعلى أساس شهر من 30 يومًا.',
});
