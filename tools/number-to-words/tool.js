import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { tafqit, CURRENCIES, MAX } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  idle: t('اكتب المبلغ ويظهر مكتوبًا بالحروف هنا.'),
  specs: [
    { id: 'n', type: 'number', label: t('المبلغ'), value: '1250.75' },
    { id: 'code', type: 'select', label: t('العملة'), options: [...Object.entries(CURRENCIES).map(([k, c]) => [k, t(c.name)]), ['none', t('بدون عملة')]] },
    { id: 'wrap', type: 'check', label: t('إضافة «فقط» و«لا غير»'), value: true, when: (v) => v.code !== 'none' },
  ],
  compute: ({ n, code, wrap }) => {
    if (n < 0) return { error: t('اكتب مبلغًا أكبر من صفر أو يساويه.') };
    if (n > MAX) return { error: t`أكبر مبلغ مدعوم هو ${fmt(MAX)}.` };
    if (code === 'none' && !Number.isInteger(n)) return { error: t('الأرقام العشرية تحتاج إلى اختيار عملة.') };
    const words = tafqit(n, code);
    return { rows: [[t('بالحروف'), wrap && code !== 'none' ? `فقط ${words} لا غير` : words, { main: true }], [t('بالأرقام'), fmt(n, 3)]] };
  },
  note: t('راجع النص قبل كتابته في الشيكات والعقود.'),
});
