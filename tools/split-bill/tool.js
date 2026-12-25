import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { splitBill } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'total', type: 'number', label: 'مبلغ الفاتورة' },
    { id: 'people', type: 'number', label: 'عدد الأشخاص', value: 2 },
    { id: 'tip', type: 'number', label: 'البقشيش', value: 0, suffix: '%' },
    { id: 'round', type: 'choice', label: 'تقريب نصيب الشخص', options: [['0', 'بدون'], ['1', 'لأقرب 1'], ['5', 'لأقرب 5']] },
  ],
  compute: (v) => {
    if (v.total <= 0 || v.tip < 0) return { error: 'اكتب مبلغًا أكبر من صفر.' };
    if (!Number.isInteger(v.people) || v.people < 1) return { error: 'اكتب عدد أشخاص صحيحًا.' };
    const r = splitBill({ ...v, round: Number(v.round) });
    return { rows: [['على كل شخص', money(r.share), { main: true }], ['المبلغ مع البقشيش', money(r.withTip)], ['البقشيش', money(r.tip)], r.extra > 0.004 && ['الزائد بعد التقريب', money(r.extra)]].filter(Boolean) };
  },
});
