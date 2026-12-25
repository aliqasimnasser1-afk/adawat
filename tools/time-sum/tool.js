import { calculator } from '../../js/ui.js';
import { fmt, money } from '../../js/format.js';
import { sumTimes, hms } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'text', type: 'textarea', label: t('المدد (كل مدة في سطر)'), placeholder: '1:30\n2:45\n0:20', ltr: true, rows: 8 },
    { id: 'rate', type: 'number', label: t('أجر الساعة (اختياري)'), optional: true },
  ],
  compute: ({ text, rate }) => {
    if (!text.trim()) return { idle: t('اكتب المدد مثل 1:30، ويظهر المجموع هنا. الرقم وحده يُحسب دقائق.') };
    const r = sumTimes(text);
    if (r.error) return r;
    return { rows: [[t('المجموع'), hms(r.total), { main: true }], [t('بالساعات العشرية'), fmt(r.total / 3600)], [t('بالدقائق'), fmt(r.total / 60)], [t('عدد المدد'), fmt(r.count)], [t('متوسط المدة'), hms(Math.round(r.total / r.count))], rate != null && [t('الأجر'), money((r.total / 3600) * rate)]].filter(Boolean) };
  },
});
