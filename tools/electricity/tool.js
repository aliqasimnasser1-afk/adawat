import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { electricity } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'watts', type: 'number', label: t('قدرة الجهاز'), suffix: t('واط'), hint: t('مكتوبة على ملصق الجهاز') },
    { id: 'hours', type: 'number', label: t('ساعات التشغيل يوميًا') },
    { id: 'count', type: 'number', label: t('عدد الأجهزة'), value: 1 },
    { id: 'days', type: 'number', label: t('أيام التشغيل في الشهر'), value: 30 },
    { id: 'price', type: 'number', label: t('سعر الكيلوواط ساعة'), value: 0.18, hint: t('عدّله حسب شريحتك في الفاتورة') },
  ],
  compute: (v) => {
    if (v.watts <= 0 || v.hours <= 0 || v.count <= 0 || v.price < 0) return { error: t('اكتب قيمًا أكبر من صفر.') };
    if (v.hours > 24 || v.days <= 0 || v.days > 31) return { error: t('تأكد من عدد الساعات والأيام.') };
    const r = electricity(v);
    return { rows: [[t('التكلفة في الشهر'), money(r.cost), { main: true }], [t('الاستهلاك'), t`${fmt(r.kwh, 1)} كيلوواط ساعة`], [t('التكلفة في يوم التشغيل'), money(r.daily)], [t('التكلفة في السنة'), money(r.cost * 12)]] };
  },
  note: t('المكيف والثلاجة يعملان بشكل متقطع، فالاستهلاك الفعلي غالبًا أقل من المحسوب. السعر بدون الضريبة.'),
});
