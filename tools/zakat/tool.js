import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { zakat } from './logic.js';

const opt = (id, label, hint) => ({ id, type: 'number', label, hint, optional: true });
export default (root) => calculator(root, {
  idle: 'اكتب سعر جرام الذهب اليوم لحساب النصاب.',
  specs: [
    { id: 'goldPrice', type: 'number', label: 'سعر جرام الذهب عيار 24 اليوم', hint: 'النصاب قيمة 85 جرامًا' },
    opt('cash', 'النقد والحسابات البنكية'), opt('goldGrams', 'وزن الذهب بالجرام (عيار 24)'), opt('goods', 'قيمة بضاعة التجارة'),
    opt('owed', 'ديون لك مرجوة السداد'), opt('debts', 'ديون عليك حالّة'),
    { id: 'year', type: 'choice', label: 'الحول', options: [['hijri', 'هجري 2.5%'], ['gregorian', 'ميلادي 2.577%']] },
  ],
  compute: (v) => {
    if (v.goldPrice <= 0) return { error: 'اكتب سعر جرام أكبر من صفر.' };
    const r = zakat(Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x ?? 0])));
    return { rows: [
      ['الزكاة الواجبة', money(r.amount), { main: true }],
      ['المال الخاضع للزكاة', money(r.total)], ['النصاب', money(r.nisab)],
      ['الحكم', r.due ? 'بلغ النصاب' : 'أقل من النصاب، لا زكاة فيه'],
    ] };
  },
  note: 'تقدير للمال الذي حال عليه الحول. مسائل حلي الاستعمال والديون فيها تفصيل، فاسأل أهل العلم في حالتك.',
});
