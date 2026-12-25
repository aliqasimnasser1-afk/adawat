import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { fromPrice, fromMargin } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('أعرف'), options: [['price', t('التكلفة وسعر البيع')], ['margin', t('التكلفة والهامش المطلوب')]] },
    { id: 'cost', type: 'number', label: t('تكلفة القطعة') },
    { id: 'price', type: 'number', label: t('سعر البيع'), when: (v) => v.mode === 'price' },
    { id: 'margin', type: 'number', label: t('هامش الربح المطلوب'), suffix: '%', when: (v) => v.mode === 'margin' },
    { id: 'qty', type: 'number', label: t('الكمية'), value: 1 },
  ],
  compute: ({ mode, cost, price, margin, qty }) => {
    if (cost <= 0 || qty <= 0 || (mode === 'price' && price <= 0)) return { error: t('اكتب قيمًا أكبر من صفر.') };
    if (mode === 'margin' && margin >= 100) return { error: t('الهامش يجب أن يكون أقل من 100%.') };
    const r = mode === 'price' ? fromPrice(cost, price) : fromMargin(cost, margin);
    return { rows: [
      mode === 'price' ? [t('هامش الربح'), `${fmt(r.margin)}%`, { main: true }] : [t('سعر البيع'), money(r.price), { main: true }],
      [r.profit < 0 ? t('الخسارة في القطعة') : t('الربح في القطعة'), money(Math.abs(r.profit))],
      [t('نسبة الزيادة على التكلفة'), `${fmt(r.markup)}%`],
      qty !== 1 && [t('ربح الكمية كلها'), money(r.profit * qty)],
    ].filter(Boolean) };
  },
  note: t('الهامش يُحسب من سعر البيع، ونسبة الزيادة تُحسب من التكلفة. لذلك يختلف الرقمان.'),
});
