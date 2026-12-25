import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { hourlyRate } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'income', type: 'number', label: t('الدخل الشهري الذي تريده') },
    { id: 'costs', type: 'number', label: t('مصاريف العمل الشهرية'), value: 0, hint: t('برامج وأجهزة وإنترنت') },
    { id: 'days', type: 'number', label: t('أيام العمل في الأسبوع'), value: 5 },
    { id: 'hours', type: 'number', label: t('ساعات مدفوعة في اليوم'), value: 5, hint: t('بدون الاجتماعات والتسويق') },
    { id: 'weeksOff', type: 'number', label: t('أسابيع الإجازة في السنة'), value: 5 },
    { id: 'margin', type: 'number', label: t('احتياط للأيام بدون عمل'), value: 10, suffix: '%' },
  ],
  compute: (v) => {
    if (v.income <= 0 || v.costs < 0 || v.margin < 0) return { error: t('اكتب دخلًا أكبر من صفر.') };
    if (v.days <= 0 || v.days > 7 || v.hours <= 0 || v.hours > 24 || v.weeksOff < 0 || v.weeksOff >= 52) return { error: t('تأكد من الأيام والساعات والأسابيع.') };
    const r = hourlyRate(v);
    return { rows: [[t('سعر الساعة'), money(r.hour), { main: true }], [t('سعر اليوم'), money(r.day)], [t('ساعات مدفوعة في السنة'), fmt(r.billable)], [t('الدخل السنوي المطلوب'), money(r.yearly)]] };
  },
});
