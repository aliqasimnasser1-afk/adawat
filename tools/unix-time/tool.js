import { calculator } from '../../js/ui.js';
import { fromUnix, toUnix, ago } from './logic.js';

const local = new Intl.DateTimeFormat('ar-u-nu-latn-ca-gregory', { dateStyle: 'full', timeStyle: 'medium' });
export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'التحويل', options: [['from', 'من رقم إلى تاريخ'], ['to', 'من تاريخ إلى رقم']] },
    { id: 'n', type: 'number', label: 'الطابع الزمني', value: Math.floor(Date.now() / 1000), when: (v) => v.mode === 'from' },
    { id: 'at', type: 'datetime-local', label: 'التاريخ والوقت بتوقيت جهازك', when: (v) => v.mode === 'to' },
  ],
  compute: ({ mode, n, at }) => {
    const r = mode === 'from' ? fromUnix(n) : { date: new Date(at), unit: 's' };
    if (!r || Number.isNaN(r.date.getTime())) return { error: 'الرقم خارج نطاق التواريخ المدعومة.' };
    const s = toUnix(r.date);
    return { rows: [
      mode === 'from' ? ['بتوقيت جهازك', local.format(r.date)] : ['Unix بالثواني', s, { main: true }],
      mode === 'from' ? ['Unix بالثواني', s] : ['بالمللي ثانية', r.date.getTime()],
      ['ISO 8601', r.date.toISOString()], ['منذ أو بعد', ago(r.date, Date.now())],
      mode === 'from' && ['قُرئ الرقم على أنه', r.unit === 'ms' ? 'مللي ثانية' : 'ثوانٍ'],
    ].filter(Boolean) };
  },
});
