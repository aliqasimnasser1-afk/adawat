import { calculator } from '../../js/ui.js';
import { fmt, money } from '../../js/format.js';
import { sumTimes, hms } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'text', type: 'textarea', label: 'المدد (كل مدة في سطر)', placeholder: '1:30\n2:45\n0:20', ltr: true, rows: 8 },
    { id: 'rate', type: 'number', label: 'أجر الساعة (اختياري)', optional: true },
  ],
  compute: ({ text, rate }) => {
    if (!text.trim()) return { idle: 'اكتب المدد مثل 1:30، ويظهر المجموع هنا. الرقم وحده يُحسب دقائق.' };
    const r = sumTimes(text);
    if (r.error) return r;
    return { rows: [['المجموع', hms(r.total), { main: true }], ['بالساعات العشرية', fmt(r.total / 3600)], ['بالدقائق', fmt(r.total / 60)], ['عدد المدد', fmt(r.count)], ['متوسط المدة', hms(Math.round(r.total / r.count))], rate != null && ['الأجر', money((r.total / 3600) * rate)]].filter(Boolean) };
  },
});
