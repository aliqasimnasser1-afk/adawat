import { calculator } from '../../js/ui.js';
import { checkIban } from './logic.js';

export default (root) => calculator(root, {
  specs: [{ id: 'iban', type: 'text', label: 'رقم الآيبان', placeholder: 'SA00 0000 0000 0000 0000 0000', ltr: true }],
  compute: ({ iban }) => {
    if (!iban.trim()) return { idle: 'اكتب رقم الآيبان وتظهر النتيجة هنا.' };
    const r = checkIban(iban);
    if (r.error) return r;
    return { rows: [['النتيجة', 'الرقم صحيح', {}], ['الآيبان مرتب', r.spaced], ['الدولة', r.country], r.bank && ['البنك', r.bank]].filter(Boolean) };
  },
  note: 'الفحص يتأكد من كتابة الرقم فقط، ولا يعرف اسم صاحب الحساب أو إن كان الحساب فعالًا. الرقم لا يخرج من جهازك.',
});
