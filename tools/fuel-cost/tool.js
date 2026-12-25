import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { fuelCost } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'distance', type: 'number', label: 'المسافة', suffix: 'كم' },
    { id: 'round', type: 'check', label: 'ذهاب وعودة' },
    { id: 'efficiency', type: 'number', label: 'استهلاك السيارة', value: 13, suffix: 'كم/لتر', hint: 'تجده في بطاقة كفاءة الوقود' },
    { id: 'price', type: 'number', label: 'سعر اللتر' },
    { id: 'people', type: 'number', label: 'عدد من يتقاسم التكلفة', value: 1 },
  ],
  compute: (v) => {
    if ([v.distance, v.efficiency, v.price].some((n) => n <= 0)) return { error: 'اكتب قيمًا أكبر من صفر.' };
    if (!Number.isInteger(v.people) || v.people < 1) return { error: 'اكتب عدد أشخاص صحيحًا.' };
    const r = fuelCost(v);
    return { rows: [['تكلفة الوقود', money(r.cost), { main: true }], ['كمية الوقود', `${fmt(r.liters, 1)} لتر`], ['المسافة الكاملة', `${fmt(r.km)} كم`], ['تكلفة الكيلومتر', money(r.perKm)], v.people > 1 && ['على كل شخص', money(r.each)]].filter(Boolean) };
  },
});
