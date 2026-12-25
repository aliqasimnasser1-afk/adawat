import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { parseFraction, calc, show, mixed } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'a', type: 'text', label: 'الكسر الأول', placeholder: '3/4', ltr: true, hint: 'اكتب 3/4 أو 1 1/2 أو 0.25' },
    { id: 'op', type: 'choice', label: 'العملية', options: [['+', 'جمع +'], ['-', 'طرح −'], ['*', 'ضرب ×'], ['/', 'قسمة ÷']] },
    { id: 'b', type: 'text', label: 'الكسر الثاني', placeholder: '1/2', ltr: true },
  ],
  compute: ({ a, op, b }) => {
    if (!a.trim() || !b.trim()) return { idle: 'اكتب الكسرين وتظهر النتيجة هنا.' };
    const [x, y] = [parseFraction(a), parseFraction(b)];
    if (!x || !y) return { error: `الكسر ${x ? 'الثاني' : 'الأول'} غير صحيح. اكتبه مثل 3/4.` };
    const r = calc(x, op, y);
    if (!r) return { error: 'لا يمكن القسمة على صفر.' };
    if (r.some((n) => !Number.isSafeInteger(n))) return { error: 'الأرقام كبيرة جدًا.' };
    return { rows: [['النتيجة', show(r), { main: true }], ['عدد كسري', mixed(r)], ['عدد عشري', fmt(r[0] / r[1], 8)], ['نسبة مئوية', `${fmt((r[0] / r[1]) * 100, 4)}%`]] };
  },
});
