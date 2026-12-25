import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { tafqit, CURRENCIES, MAX } from './logic.js';

export default (root) => calculator(root, {
  idle: 'اكتب المبلغ ويظهر مكتوبًا بالحروف هنا.',
  specs: [
    { id: 'n', type: 'number', label: 'المبلغ', value: '1250.75' },
    { id: 'code', type: 'select', label: 'العملة', options: [...Object.entries(CURRENCIES).map(([k, c]) => [k, c.name]), ['none', 'بدون عملة']] },
    { id: 'wrap', type: 'check', label: 'إضافة «فقط» و«لا غير»', value: true, when: (v) => v.code !== 'none' },
  ],
  compute: ({ n, code, wrap }) => {
    if (n < 0) return { error: 'اكتب مبلغًا أكبر من صفر أو يساويه.' };
    if (n > MAX) return { error: `أكبر مبلغ مدعوم هو ${fmt(MAX)}.` };
    if (code === 'none' && !Number.isInteger(n)) return { error: 'الأرقام العشرية تحتاج إلى اختيار عملة.' };
    const words = tafqit(n, code);
    return { rows: [['بالحروف', wrap && code !== 'none' ? `فقط ${words} لا غير` : words, { main: true }], ['بالأرقام', fmt(n, 3)]] };
  },
  note: 'راجع النص قبل كتابته في الشيكات والعقود.',
});
