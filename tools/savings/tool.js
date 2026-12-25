import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { savings } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'start', type: 'number', label: 'المبلغ الموجود الآن', value: 0 },
    { id: 'monthly', type: 'number', label: 'الادخار الشهري' },
    { id: 'rate', type: 'number', label: 'العائد السنوي المتوقع', value: 0, suffix: '%', hint: 'اكتب 0 للادخار بدون استثمار' },
    { id: 'years', type: 'number', label: 'المدة بالسنوات', value: 5 },
  ],
  compute: (v) => {
    if (v.start < 0 || v.monthly < 0 || v.rate < 0 || v.rate > 100) return { error: 'اكتب قيمًا موجبة.' };
    if (v.years <= 0 || v.years > 60) return { error: 'اكتب مدة بين شهر و60 سنة.' };
    const r = savings(v);
    const step = Math.ceil(r.byYear.length / 10);
    return { rows: [['المبلغ في النهاية', money(r.balance), { main: true }], ['مجموع ما ادخرته', money(r.paid)], ['العائد', money(r.growth)],
      ...r.byYear.filter((y) => y.year % step === 0).map((y) => [`بعد السنة ${y.year}`, money(y.balance)])] };
  },
  note: 'العائد افتراض ثابت للتوضيح. الاستثمارات الحقيقية ترتفع وتنخفض.',
});
