import { calculator } from '../../js/ui.js';
import { fmt, plural, DAY } from '../../js/format.js';
import { timeDiff, hm } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'from', type: 'time', label: t('من الساعة'), value: '08:00' },
    { id: 'to', type: 'time', label: t('إلى الساعة'), value: '16:30' },
    { id: 'rest', type: 'number', label: t('وقت الراحة بالدقائق'), value: 0 },
    { id: 'days', type: 'number', label: t('عدد الأيام'), value: 1, hint: t('لحساب مجموع الأسبوع أو الشهر') },
  ],
  compute: ({ from, to, rest, days }) => {
    if (!Number.isInteger(rest) || rest < 0 || !Number.isInteger(days) || days < 1) return { error: t('اكتب دقائق الراحة وعدد الأيام بأرقام صحيحة.') };
    const r = timeDiff(from, to, rest);
    if (r.net < 0) return { error: t('وقت الراحة أطول من المدة نفسها.') };
    return { rows: [[t('المدة'), hm(r.net), { main: true }], [t('بالساعات العشرية'), fmt(r.net / 60)], [t('بالدقائق'), fmt(r.net)], r.overnight && [t('ملاحظة'), t('النهاية في اليوم التالي')], days > 1 && [t`المجموع في ${plural(days, DAY)}`, hm(r.net * days)]].filter(Boolean) };
  },
});
