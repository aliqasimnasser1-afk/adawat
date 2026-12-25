import { calculator } from '../../js/ui.js';
import { money } from '../../js/format.js';
import { zakat } from './logic.js';
import { t } from '../../js/i18n.js';

const opt = (id, label, hint) => ({ id, type: 'number', label, hint, optional: true });
export default (root) => calculator(root, {
  idle: t('اكتب سعر جرام الذهب اليوم لحساب النصاب.'),
  specs: [
    { id: 'goldPrice', type: 'number', label: t('سعر جرام الذهب عيار 24 اليوم'), hint: t('النصاب قيمة 85 جرامًا') },
    opt('cash', t('النقد والحسابات البنكية')), opt('goldGrams', t('وزن الذهب بالجرام (عيار 24)')), opt('goods', t('قيمة بضاعة التجارة')),
    opt('owed', t('ديون لك مرجوة السداد')), opt('debts', t('ديون عليك حالّة')),
    { id: 'year', type: 'choice', label: t('الحول'), options: [['hijri', t('هجري 2.5%')], ['gregorian', t('ميلادي 2.577%')]] },
  ],
  compute: (v) => {
    if (v.goldPrice <= 0) return { error: t('اكتب سعر جرام أكبر من صفر.') };
    const r = zakat(Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x ?? 0])));
    return { rows: [
      [t('الزكاة الواجبة'), money(r.amount), { main: true }],
      [t('المال الخاضع للزكاة'), money(r.total)], [t('النصاب'), money(r.nisab)],
      [t('الحكم'), r.due ? t('بلغ النصاب') : t('أقل من النصاب، لا زكاة فيه')],
    ] };
  },
  note: t('تقدير للمال الذي حال عليه الحول. مسائل حلي الاستعمال والديون فيها تفصيل، فاسأل أهل العلم في حالتك.'),
});
