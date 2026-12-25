import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { goldPrice } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'gram24', type: 'number', label: 'سعر جرام عيار 24', hint: 'من سعر السوق اليوم' },
    { id: 'weight', type: 'number', label: 'الوزن', suffix: 'جرام' },
    { id: 'karat', type: 'choice', label: 'العيار', options: [['24', '24'], ['22', '22'], ['21', '21'], ['18', '18']], value: '21' },
    { id: 'making', type: 'number', label: 'المصنعية للجرام', value: 0 },
    { id: 'vat', type: 'number', label: 'الضريبة', value: 15, suffix: '%', hint: 'في السعودية: سبائك الاستثمار بنقاء 99% وأعلى بنسبة صفر' },
  ],
  compute: (v) => {
    if (v.gram24 <= 0 || v.weight <= 0 || v.making < 0 || v.vat < 0) return { error: 'اكتب قيمًا أكبر من صفر.' };
    const r = goldPrice({ ...v, karat: Number(v.karat) });
    return { rows: [['السعر النهائي', money(r.total), { main: true }], [`جرام عيار ${v.karat}`, money(r.gram)], ['قيمة الذهب', money(r.metal)], ['المصنعية', money(r.work)], ['الضريبة', money(r.tax)]] };
  },
});
