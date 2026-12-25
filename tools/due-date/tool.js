import { calculator } from '../../js/ui.js';
import { parseISO, today, gregText, hijriText, toHijri } from '../../js/dates.js';
import { plural, DAY, WEEK } from '../../js/format.js';
import { dueDate } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  idle: t('اختاري تاريخ أول يوم من آخر دورة.'),
  specs: [
    { id: 'last', type: 'date', label: t('أول يوم من آخر دورة') },
    { id: 'cycle', type: 'number', label: t('طول الدورة بالأيام'), value: 28 },
  ],
  compute: ({ last, cycle }) => {
    const d = parseISO(last);
    const now = today();
    if (!d || d > now) return { error: t('اختاري تاريخًا سابقًا لليوم.') };
    if (!Number.isInteger(cycle) || cycle < 20 || cycle > 45) return { error: t('طول الدورة المعتاد بين 20 و45 يومًا.') };
    const r = dueDate(d, now, cycle);
    if (r.left < -21) return { error: t('التاريخ أقدم من مدة حمل كاملة. تأكدي من السنة.') };
    return { rows: [[t('الموعد المتوقع'), gregText(r.due), { main: true }], [t('بالهجري'), hijriText(toHijri(r.due))],
      r.passed >= 0 && [t('العمر الحالي للحمل'), [[r.week, WEEK], [r.day, DAY]].filter(([n]) => n).map(([n, w]) => plural(n, w)).join(t(' و')) || t('أول يوم')], r.passed >= 0 && [t('الثلث'), [t('الأول'), t('الثاني'), t('الثالث')][r.third - 1]],
      [t('المتبقي'), r.left > 0 ? plural(r.left, DAY) : t('وصل الموعد المتوقع')]].filter(Boolean) };
  },
  note: t('تقدير حسابي فقط، وأغلب الولادات تكون قبله أو بعده بأيام. الموعد الأدق تحدده الطبيبة بالسونار.'),
});
