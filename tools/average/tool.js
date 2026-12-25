import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { parseList, stats } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [{ id: 'text', type: 'textarea', label: t('الأرقام'), placeholder: '12 15 9 20', ltr: true }],
  compute: ({ text }) => {
    const { nums, error } = parseList(text);
    if (error) return { error };
    if (!nums.length) return { idle: t('اكتب الأرقام وبينها مسافة أو سطر جديد.') };
    const s = stats(nums);
    const f = (x) => fmt(x, 4);
    return { rows: [[t('المتوسط'), f(s.mean), { main: true }], [t('الوسيط'), f(s.median)], [t('المنوال'), s.mode.length ? s.mode.slice(0, 5).map(f).join(t('، ')) : t('لا يوجد تكرار')], [t('المجموع'), f(s.sum)], [t('العدد'), fmt(s.n)], [t('الأصغر والأكبر'), `${f(s.min)} - ${f(s.max)}`], [t('المدى'), f(s.max - s.min)], [t('الانحراف المعياري'), f(s.sd)], [t('انحراف العينة'), f(s.sample)]] };
  },
});
