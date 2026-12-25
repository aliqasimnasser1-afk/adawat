import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { hourlyRate } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'income', type: 'number', label: 'الدخل الشهري الذي تريده' },
    { id: 'costs', type: 'number', label: 'مصاريف العمل الشهرية', value: 0, hint: 'برامج وأجهزة وإنترنت' },
    { id: 'days', type: 'number', label: 'أيام العمل في الأسبوع', value: 5 },
    { id: 'hours', type: 'number', label: 'ساعات مدفوعة في اليوم', value: 5, hint: 'بدون الاجتماعات والتسويق' },
    { id: 'weeksOff', type: 'number', label: 'أسابيع الإجازة في السنة', value: 5 },
    { id: 'margin', type: 'number', label: 'احتياط للأيام بدون عمل', value: 10, suffix: '%' },
  ],
  compute: (v) => {
    if (v.income <= 0 || v.costs < 0 || v.margin < 0) return { error: 'اكتب دخلًا أكبر من صفر.' };
    if (v.days <= 0 || v.days > 7 || v.hours <= 0 || v.hours > 24 || v.weeksOff < 0 || v.weeksOff >= 52) return { error: 'تأكد من الأيام والساعات والأسابيع.' };
    const r = hourlyRate(v);
    return { rows: [['سعر الساعة', money(r.hour), { main: true }], ['سعر اليوم', money(r.day)], ['ساعات مدفوعة في السنة', fmt(r.billable)], ['الدخل السنوي المطلوب', money(r.yearly)]] };
  },
});
