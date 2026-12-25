import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { overtime } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'basic', type: 'number', label: t('الراتب الأساسي') },
    { id: 'allowances', type: 'number', label: t('البدلات الثابتة'), value: 0 },
    { id: 'hours', type: 'number', label: t('الساعات الإضافية') },
    { id: 'dayHours', type: 'number', label: t('ساعات الدوام اليومية'), value: 8 },
  ],
  compute: (v) => {
    if (v.basic <= 0 || v.allowances < 0 || v.hours < 0 || v.dayHours <= 0 || v.dayHours > 24) return { error: t('تأكد من الراتب وعدد الساعات.') };
    const r = overtime(v);
    return { rows: [[t('أجر العمل الإضافي'), money(r.total), { main: true }], [t('أجر الساعة العادية'), money(r.hour)], [t('أجر الساعة الإضافية'), money(r.rate)]] };
  },
  note: t('حسب المادة 107 من نظام العمل السعودي: أجر الساعة زائد 50% من أجرها الأساسي، وعلى أساس شهر من 30 يومًا.'),
});
