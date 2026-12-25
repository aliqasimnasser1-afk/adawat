import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { parseList, stats } from './logic.js';

export default (root) => calculator(root, {
  specs: [{ id: 'text', type: 'textarea', label: 'الأرقام', placeholder: '12 15 9 20', ltr: true }],
  compute: ({ text }) => {
    const { nums, error } = parseList(text);
    if (error) return { error };
    if (!nums.length) return { idle: 'اكتب الأرقام وبينها مسافة أو سطر جديد.' };
    const s = stats(nums);
    const f = (x) => fmt(x, 4);
    return { rows: [['المتوسط', f(s.mean), { main: true }], ['الوسيط', f(s.median)], ['المنوال', s.mode.length ? s.mode.slice(0, 5).map(f).join('، ') : 'لا يوجد تكرار'], ['المجموع', f(s.sum)], ['العدد', fmt(s.n)], ['الأصغر والأكبر', `${f(s.min)} - ${f(s.max)}`], ['المدى', f(s.max - s.min)], ['الانحراف المعياري', f(s.sd)], ['انحراف العينة', f(s.sample)]] };
  },
});
