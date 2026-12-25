import { calculator } from '../../js/ui.js';
import { fromUnix, toUnix, ago } from './logic.js';
import { t, isEn } from '../../js/i18n.js';

const local = new Intl.DateTimeFormat(isEn ? 'en-GB' : 'ar-u-nu-latn-ca-gregory', { dateStyle: 'full', timeStyle: 'medium' });
export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('التحويل'), options: [['from', t('من رقم إلى تاريخ')], ['to', t('من تاريخ إلى رقم')]] },
    { id: 'n', type: 'number', label: t('الطابع الزمني'), value: Math.floor(Date.now() / 1000), when: (v) => v.mode === 'from' },
    { id: 'at', type: 'datetime-local', label: t('التاريخ والوقت بتوقيت جهازك'), when: (v) => v.mode === 'to' },
  ],
  compute: ({ mode, n, at }) => {
    const r = mode === 'from' ? fromUnix(n) : { date: new Date(at), unit: 's' };
    if (!r || Number.isNaN(r.date.getTime())) return { error: t('الرقم خارج نطاق التواريخ المدعومة.') };
    const s = toUnix(r.date);
    return { rows: [
      mode === 'from' ? [t('بتوقيت جهازك'), local.format(r.date)] : [t('Unix بالثواني'), s, { main: true }],
      mode === 'from' ? [t('Unix بالثواني'), s] : [t('بالمللي ثانية'), r.date.getTime()],
      ['ISO 8601', r.date.toISOString()], [t('منذ أو بعد'), ago(r.date, Date.now())],
      mode === 'from' && [t('قُرئ الرقم على أنه'), r.unit === 'ms' ? t('مللي ثانية') : t('ثوانٍ')],
    ].filter(Boolean) };
  },
});
