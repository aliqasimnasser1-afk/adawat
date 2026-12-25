import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { fromPrice, fromMargin } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'أعرف', options: [['price', 'التكلفة وسعر البيع'], ['margin', 'التكلفة والهامش المطلوب']] },
    { id: 'cost', type: 'number', label: 'تكلفة القطعة' },
    { id: 'price', type: 'number', label: 'سعر البيع', when: (v) => v.mode === 'price' },
    { id: 'margin', type: 'number', label: 'هامش الربح المطلوب', suffix: '%', when: (v) => v.mode === 'margin' },
    { id: 'qty', type: 'number', label: 'الكمية', value: 1 },
  ],
  compute: ({ mode, cost, price, margin, qty }) => {
    if (cost <= 0 || qty <= 0 || (mode === 'price' && price <= 0)) return { error: 'اكتب قيمًا أكبر من صفر.' };
    if (mode === 'margin' && margin >= 100) return { error: 'الهامش يجب أن يكون أقل من 100%.' };
    const r = mode === 'price' ? fromPrice(cost, price) : fromMargin(cost, margin);
    return { rows: [
      mode === 'price' ? ['هامش الربح', `${fmt(r.margin)}%`, { main: true }] : ['سعر البيع', money(r.price), { main: true }],
      [r.profit < 0 ? 'الخسارة في القطعة' : 'الربح في القطعة', money(Math.abs(r.profit))],
      ['نسبة الزيادة على التكلفة', `${fmt(r.markup)}%`],
      qty !== 1 && ['ربح الكمية كلها', money(r.profit * qty)],
    ].filter(Boolean) };
  },
  note: 'الهامش يُحسب من سعر البيع، ونسبة الزيادة تُحسب من التكلفة. لذلك يختلف الرقمان.',
});
