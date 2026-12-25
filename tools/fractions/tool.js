import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { parseFraction, calc, show, mixed } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'a', type: 'text', label: t('الكسر الأول'), placeholder: '3/4', ltr: true, hint: t('اكتب 3/4 أو 1 1/2 أو 0.25') },
    { id: 'op', type: 'choice', label: t('العملية'), options: [['+', t('جمع +')], ['-', t('طرح −')], ['*', t('ضرب ×')], ['/', t('قسمة ÷')]] },
    { id: 'b', type: 'text', label: t('الكسر الثاني'), placeholder: '1/2', ltr: true },
  ],
  compute: ({ a, op, b }) => {
    if (!a.trim() || !b.trim()) return { idle: t('اكتب الكسرين وتظهر النتيجة هنا.') };
    const [x, y] = [parseFraction(a), parseFraction(b)];
    if (!x || !y) return { error: t`الكسر ${x ? t('الثاني', 'second') : t('الأول', 'first')} غير صحيح. اكتبه مثل 3/4.` };
    const r = calc(x, op, y);
    if (!r) return { error: t('لا يمكن القسمة على صفر.') };
    if (r.some((n) => !Number.isSafeInteger(n))) return { error: t('الأرقام كبيرة جدًا.') };
    return { rows: [[t('النتيجة'), show(r), { main: true }], [t('عدد كسري'), mixed(r)], [t('عدد عشري'), fmt(r[0] / r[1], 8)], [t('نسبة مئوية'), `${fmt((r[0] / r[1]) * 100, 4)}%`]] };
  },
});
