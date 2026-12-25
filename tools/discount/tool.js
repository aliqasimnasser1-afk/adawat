import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { discount } from './logic.js';

const valid = (p) => p >= 0 && p <= 100;

export default (root) => calculator(root, {
  specs: [
    { id: 'price', type: 'number', label: 'السعر الأصلي', placeholder: '300' },
    { id: 'first', type: 'number', label: 'الخصم', suffix: '%', placeholder: '30' },
    { id: 'second', type: 'number', label: 'خصم إضافي (اختياري)', suffix: '%', optional: true, hint: 'مثل كود الخصم. يُحسب من السعر بعد الخصم الأول.' },
  ],
  compute: ({ price, first, second }) => {
    if (price < 0) return { error: 'اكتب سعرًا أكبر من صفر.' };
    if (!valid(first) || !valid(second ?? 0)) return { error: 'نسبة الخصم بين 0 و100.' };
    const r = discount(price, first, second ?? 0);
    return { rows: [['السعر بعد الخصم', money(r.final), { main: true }], ['توفّر', money(r.saved)], ['الخصم الفعلي', `${fmt(r.effective)}%`]] };
  },
});
