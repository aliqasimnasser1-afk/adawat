import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { electricity } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'watts', type: 'number', label: 'قدرة الجهاز', suffix: 'واط', hint: 'مكتوبة على ملصق الجهاز' },
    { id: 'hours', type: 'number', label: 'ساعات التشغيل يوميًا' },
    { id: 'count', type: 'number', label: 'عدد الأجهزة', value: 1 },
    { id: 'days', type: 'number', label: 'أيام التشغيل في الشهر', value: 30 },
    { id: 'price', type: 'number', label: 'سعر الكيلوواط ساعة', value: 0.18, hint: 'عدّله حسب شريحتك في الفاتورة' },
  ],
  compute: (v) => {
    if (v.watts <= 0 || v.hours <= 0 || v.count <= 0 || v.price < 0) return { error: 'اكتب قيمًا أكبر من صفر.' };
    if (v.hours > 24 || v.days <= 0 || v.days > 31) return { error: 'تأكد من عدد الساعات والأيام.' };
    const r = electricity(v);
    return { rows: [['التكلفة في الشهر', money(r.cost), { main: true }], ['الاستهلاك', `${fmt(r.kwh, 1)} كيلوواط ساعة`], ['التكلفة في يوم التشغيل', money(r.daily)], ['التكلفة في السنة', money(r.cost * 12)]] };
  },
  note: 'المكيف والثلاجة يعملان بشكل متقطع، فالاستهلاك الفعلي غالبًا أقل من المحسوب. السعر بدون الضريبة.',
});
