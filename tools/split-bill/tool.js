import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { splitBill } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'total', type: 'number', label: t('مبلغ الفاتورة') },
    { id: 'people', type: 'number', label: t('عدد الأشخاص'), value: 2 },
    { id: 'tip', type: 'number', label: t('البقشيش'), value: 0, suffix: '%' },
    { id: 'round', type: 'choice', label: t('تقريب نصيب الشخص'), options: [['0', t('بدون')], ['1', t('لأقرب 1')], ['5', t('لأقرب 5')]] },
  ],
  compute: (v) => {
    if (v.total <= 0 || v.tip < 0) return { error: t('اكتب مبلغًا أكبر من صفر.') };
    if (!Number.isInteger(v.people) || v.people < 1) return { error: t('اكتب عدد أشخاص صحيحًا.') };
    const r = splitBill({ ...v, round: Number(v.round) });
    return { rows: [[t('على كل شخص'), money(r.share), { main: true }], [t('المبلغ مع البقشيش'), money(r.withTip)], [t('البقشيش'), money(r.tip)], r.extra > 0.004 && [t('الزائد بعد التقريب'), money(r.extra)]].filter(Boolean) };
  },
});
