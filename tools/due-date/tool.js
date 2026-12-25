import { calculator } from '../../js/ui.js';
import { parseISO, today, gregText, hijriText, toHijri } from '../../js/dates.js';
import { plural, DAY, WEEK } from '../../js/format.js';
import { dueDate } from './logic.js';

export default (root) => calculator(root, {
  idle: 'اختاري تاريخ أول يوم من آخر دورة.',
  specs: [
    { id: 'last', type: 'date', label: 'أول يوم من آخر دورة' },
    { id: 'cycle', type: 'number', label: 'طول الدورة بالأيام', value: 28 },
  ],
  compute: ({ last, cycle }) => {
    const d = parseISO(last);
    const now = today();
    if (!d || d > now) return { error: 'اختاري تاريخًا سابقًا لليوم.' };
    if (!Number.isInteger(cycle) || cycle < 20 || cycle > 45) return { error: 'طول الدورة المعتاد بين 20 و45 يومًا.' };
    const r = dueDate(d, now, cycle);
    if (r.left < -21) return { error: 'التاريخ أقدم من مدة حمل كاملة. تأكدي من السنة.' };
    return { rows: [['الموعد المتوقع', gregText(r.due), { main: true }], ['بالهجري', hijriText(toHijri(r.due))],
      r.passed >= 0 && ['العمر الحالي للحمل', [[r.week, WEEK], [r.day, DAY]].filter(([n]) => n).map(([n, w]) => plural(n, w)).join(' و') || 'أول يوم'], r.passed >= 0 && ['الثلث', ['الأول', 'الثاني', 'الثالث'][r.third - 1]],
      ['المتبقي', r.left > 0 ? plural(r.left, DAY) : 'وصل الموعد المتوقع']].filter(Boolean) };
  },
  note: 'تقدير حسابي فقط، وأغلب الولادات تكون قبله أو بعده بأيام. الموعد الأدق تحدده الطبيبة بالسونار.',
});
