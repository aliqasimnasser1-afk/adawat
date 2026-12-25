import { calculator } from '../../js/ui.js';
import { checkIban } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [{ id: 'iban', type: 'text', label: t('رقم الآيبان'), placeholder: 'SA00 0000 0000 0000 0000 0000', ltr: true }],
  compute: ({ iban }) => {
    if (!iban.trim()) return { idle: t('اكتب رقم الآيبان وتظهر النتيجة هنا.') };
    const r = checkIban(iban);
    if (r.error) return r;
    return { rows: [[t('النتيجة'), t('الرقم صحيح'), { main: true }], [t('الآيبان مرتب'), r.spaced], [t('الدولة'), r.country], r.bank && [t('البنك'), r.bank]].filter(Boolean) };
  },
  note: t('الفحص يتأكد من كتابة الرقم فقط، ولا يعرف اسم صاحب الحساب أو إن كان الحساب فعالًا. الرقم لا يخرج من جهازك.'),
});
