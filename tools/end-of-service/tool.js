import { calculator } from '../../js/ui.js';
import { money, fmt, plural, DAY, MONTH, YEAR } from '../../js/format.js';
import { parseISO, daysBetween, diffYMD } from '../../js/dates.js';
import { endOfService } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'salary', type: 'number', label: 'آخر راتب شهري مع البدلات الثابتة' },
    { id: 'from', type: 'date', label: 'تاريخ بداية العمل' },
    { id: 'to', type: 'date', label: 'آخر يوم عمل' },
    { id: 'reason', type: 'choice', label: 'سبب نهاية العلاقة', options: [['end', 'انتهاء العقد أو إنهاء من الشركة'], ['quit', 'استقالة']] },
  ],
  compute: ({ salary, from, to, reason }) => {
    const [a, b] = [parseISO(from), parseISO(to)];
    if (salary <= 0) return { error: 'اكتب راتبًا أكبر من صفر.' };
    if (!a || !b || b <= a) return { error: 'آخر يوم عمل يجب أن يكون بعد تاريخ البداية.' };
    const d = diffYMD(a, b);
    const years = d.years + d.months / 12 + d.days / 365;
    const r = endOfService({ salary, years, reason });
    return { rows: [
      ['المكافأة التقديرية', money(r.amount), { main: true }],
      ['مدة الخدمة', [[d.years, YEAR], [d.months, MONTH], [d.days, DAY]].filter(([n]) => n).map(([n, w]) => plural(n, w)).join(' و')],
      ['المكافأة الكاملة', money(r.full)],
      ['النسبة المستحقة', r.share === 1 ? 'كاملة' : r.share === 0 ? 'لا تستحق قبل سنتين' : r.share < 0.5 ? 'الثلث' : 'الثلثان'],
      ['مجموع أيام الخدمة', fmt(daysBetween(a, b))],
    ] };
  },
  note: 'تقدير حسب المادتين 84 و85 من نظام العمل السعودي. الفصل بموجب المادة 80 وبعض حالات الاستقالة لها أحكام خاصة.',
});
