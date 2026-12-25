import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { solve } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'kind', type: 'choice', label: 'نوع التناسب', options: [['direct', 'طردي: يزيد مع بعض'], ['inverse', 'عكسي: واحد يزيد والثاني ينقص']] },
    { id: 'a', type: 'number', label: 'إذا كان' }, { id: 'b', type: 'number', label: 'يقابله' }, { id: 'c', type: 'number', label: 'فكم يقابل' },
  ],
  compute: ({ kind, a, b, c }) => {
    const inverse = kind === 'inverse';
    if (inverse ? c === 0 : a === 0) return { error: 'لا يمكن القسمة على صفر. غيّر القيمة.' };
    return { rows: [['النتيجة', fmt(solve(a, b, c, inverse), 6), { main: true }], ['طريقة الحل', inverse ? `${fmt(a, 6)} × ${fmt(b, 6)} ÷ ${fmt(c, 6)}` : `${fmt(b, 6)} × ${fmt(c, 6)} ÷ ${fmt(a, 6)}`]] };
  },
  note: 'مثال طردي: 3 أقلام بـ 12، فكم سعر 5؟ مثال عكسي: 4 عمال ينهون العمل في 6 أيام، فكم يحتاج 8 عمال؟',
});
