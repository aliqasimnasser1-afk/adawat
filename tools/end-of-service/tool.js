import { calculator } from '../../js/ui.js';
import { money, fmt, plural, DAY, MONTH, YEAR } from '../../js/format.js';
import { parseISO, daysBetween, diffYMD } from '../../js/dates.js';
import { endOfService } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'salary', type: 'number', label: t('آخر راتب شهري مع البدلات الثابتة') },
    { id: 'from', type: 'date', label: t('تاريخ بداية العمل') },
    { id: 'to', type: 'date', label: t('آخر يوم عمل') },
    { id: 'reason', type: 'choice', label: t('سبب نهاية العلاقة'), options: [['end', t('انتهاء العقد أو إنهاء من الشركة')], ['quit', t('استقالة')]] },
  ],
  compute: ({ salary, from, to, reason }) => {
    const [a, b] = [parseISO(from), parseISO(to)];
    if (salary <= 0) return { error: t('اكتب راتبًا أكبر من صفر.') };
    if (!a || !b || b <= a) return { error: t('آخر يوم عمل يجب أن يكون بعد تاريخ البداية.') };
    const d = diffYMD(a, b);
    const years = d.years + d.months / 12 + d.days / 365;
    const r = endOfService({ salary, years, reason });
    return { rows: [
      [t('المكافأة التقديرية'), money(r.amount), { main: true }],
      [t('مدة الخدمة'), [[d.years, YEAR], [d.months, MONTH], [d.days, DAY]].filter(([n]) => n).map(([n, w]) => plural(n, w)).join(t(' و'))],
      [t('المكافأة الكاملة'), money(r.full)],
      [t('النسبة المستحقة'), r.share === 1 ? t('كاملة') : r.share === 0 ? t('لا تستحق قبل سنتين') : r.share < 0.5 ? t('الثلث') : t('الثلثان')],
      [t('مجموع أيام الخدمة'), fmt(daysBetween(a, b))],
    ] };
  },
  note: t('تقدير حسب المادتين 84 و85 من نظام العمل السعودي. الفصل بموجب المادة 80 وبعض حالات الاستقالة لها أحكام خاصة.'),
});
