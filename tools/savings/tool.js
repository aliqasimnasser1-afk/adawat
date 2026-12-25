import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { savings } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'start', type: 'number', label: t('المبلغ الموجود الآن'), value: 0 },
    { id: 'monthly', type: 'number', label: t('الادخار الشهري') },
    { id: 'rate', type: 'number', label: t('العائد السنوي المتوقع'), value: 0, suffix: '%', hint: t('اكتب 0 للادخار بدون استثمار') },
    { id: 'years', type: 'number', label: t('المدة بالسنوات'), value: 5 },
  ],
  compute: (v) => {
    if (v.start < 0 || v.monthly < 0 || v.rate < 0 || v.rate > 100) return { error: t('اكتب قيمًا موجبة.') };
    if (v.years <= 0 || v.years > 60) return { error: t('اكتب مدة بين شهر و60 سنة.') };
    const r = savings(v);
    const step = Math.ceil(r.byYear.length / 10);
    return { rows: [[t('المبلغ في النهاية'), money(r.balance), { main: true }], [t('مجموع ما ادخرته'), money(r.paid)], [t('العائد'), money(r.growth)],
      ...r.byYear.filter((y) => y.year % step === 0).map((y) => [t`بعد السنة ${y.year}`, money(y.balance)])] };
  },
  note: t('العائد افتراض ثابت للتوضيح. الاستثمارات الحقيقية ترتفع وتنخفض.'),
});
