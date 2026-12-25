import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { fuelCost } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'distance', type: 'number', label: t('المسافة'), suffix: t('كم') },
    { id: 'round', type: 'check', label: t('ذهاب وعودة') },
    { id: 'efficiency', type: 'number', label: t('استهلاك السيارة'), value: 13, suffix: t('كم/لتر'), hint: t('تجده في بطاقة كفاءة الوقود') },
    { id: 'price', type: 'number', label: t('سعر اللتر') },
    { id: 'people', type: 'number', label: t('عدد من يتقاسم التكلفة'), value: 1 },
  ],
  compute: (v) => {
    if ([v.distance, v.efficiency, v.price].some((n) => n <= 0)) return { error: t('اكتب قيمًا أكبر من صفر.') };
    if (!Number.isInteger(v.people) || v.people < 1) return { error: t('اكتب عدد أشخاص صحيحًا.') };
    const r = fuelCost(v);
    return { rows: [[t('تكلفة الوقود'), money(r.cost), { main: true }], [t('كمية الوقود'), t`${fmt(r.liters, 1)} لتر`], [t('المسافة الكاملة'), t`${fmt(r.km)} كم`], [t('تكلفة الكيلومتر'), money(r.perKm)], v.people > 1 && [t('على كل شخص'), money(r.each)]].filter(Boolean) };
  },
});
