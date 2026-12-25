import { calculator } from '../../js/ui.js';
import { money, fmt } from '../../js/format.js';
import { discount } from './logic.js';
import { t } from '../../js/i18n.js';

const valid = (p) => p >= 0 && p <= 100;

export default (root) => calculator(root, {
  specs: [
    { id: 'price', type: 'number', label: t('السعر الأصلي'), placeholder: '300' },
    { id: 'first', type: 'number', label: t('الخصم'), suffix: '%', placeholder: '30' },
    { id: 'second', type: 'number', label: t('خصم إضافي (اختياري)'), suffix: '%', optional: true, hint: t('مثل كود الخصم. يُحسب من السعر بعد الخصم الأول.') },
  ],
  compute: ({ price, first, second }) => {
    if (price < 0) return { error: t('اكتب سعرًا أكبر من صفر.') };
    if (!valid(first) || !valid(second ?? 0)) return { error: t('نسبة الخصم بين 0 و100.') };
    const r = discount(price, first, second ?? 0);
    return { rows: [[t('السعر بعد الخصم'), money(r.final), { main: true }], [t('توفّر'), money(r.saved)], [t('الخصم الفعلي'), `${fmt(r.effective)}%`]] };
  },
});
