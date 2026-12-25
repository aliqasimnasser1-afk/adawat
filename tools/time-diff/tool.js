import { calculator } from '../../js/ui.js';
import { fmt, plural, DAY } from '../../js/format.js';
import { timeDiff, hm } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'from', type: 'time', label: 'من الساعة', value: '08:00' },
    { id: 'to', type: 'time', label: 'إلى الساعة', value: '16:30' },
    { id: 'rest', type: 'number', label: 'وقت الراحة بالدقائق', value: 0 },
    { id: 'days', type: 'number', label: 'عدد الأيام', value: 1, hint: 'لحساب مجموع الأسبوع أو الشهر' },
  ],
  compute: ({ from, to, rest, days }) => {
    if (!Number.isInteger(rest) || rest < 0 || !Number.isInteger(days) || days < 1) return { error: 'اكتب دقائق الراحة وعدد الأيام بأرقام صحيحة.' };
    const r = timeDiff(from, to, rest);
    if (r.net < 0) return { error: 'وقت الراحة أطول من المدة نفسها.' };
    return { rows: [['المدة', hm(r.net), { main: true }], ['بالساعات العشرية', fmt(r.net / 60)], ['بالدقائق', fmt(r.net)], r.overnight && ['ملاحظة', 'النهاية في اليوم التالي'], days > 1 && [`المجموع في ${plural(days, DAY)}`, hm(r.net * days)]].filter(Boolean) };
  },
});
