import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { goldPrice } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'gram24', type: 'number', label: t('سعر جرام عيار 24'), hint: t('من سعر السوق اليوم') },
    { id: 'weight', type: 'number', label: t('الوزن'), suffix: t('جرام') },
    { id: 'karat', type: 'choice', label: t('العيار'), options: [['24', '24'], ['22', '22'], ['21', '21'], ['18', '18']], value: '21' },
    { id: 'making', type: 'number', label: t('المصنعية للجرام'), value: 0 },
    { id: 'vat', type: 'number', label: t('الضريبة'), value: 15, suffix: '%', hint: t('في السعودية: سبائك الاستثمار بنقاء 99% وأعلى بنسبة صفر') },
  ],
  compute: (v) => {
    if (v.gram24 <= 0 || v.weight <= 0 || v.making < 0 || v.vat < 0) return { error: t('اكتب قيمًا أكبر من صفر.') };
    const r = goldPrice({ ...v, karat: Number(v.karat) });
    return { rows: [[t('السعر النهائي'), money(r.total), { main: true }], [t`جرام عيار ${v.karat}`, money(r.gram)], [t('قيمة الذهب'), money(r.metal)], [t('المصنعية'), money(r.work)], [t('الضريبة'), money(r.tax)]] };
  },
});
