import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { percentOf, whatPercent, change } from './logic.js';
import { t } from '../../js/i18n.js';

const is = (m) => (v) => v.mode === m;
const ZERO = { error: t('لا يمكن حساب النسبة من صفر.') };

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('ماذا تريد أن تحسب؟'), options: [['of', t('نسبة من رقم')], ['what', t('رقم كنسبة من رقم')], ['change', t('نسبة التغير')]] },
    { id: 'p', type: 'number', label: t('النسبة'), suffix: '%', placeholder: '20', when: is('of') },
    { id: 'n', type: 'number', label: t('من الرقم'), placeholder: '350', when: is('of') },
    { id: 'part', type: 'number', label: t('الجزء'), placeholder: '45', when: is('what') },
    { id: 'whole', type: 'number', label: t('الكل'), placeholder: '60', when: is('what') },
    { id: 'from', type: 'number', label: t('القيمة القديمة'), placeholder: '80', when: is('change') },
    { id: 'to', type: 'number', label: t('القيمة الجديدة'), placeholder: '100', when: is('change') },
  ],
  compute: (v) => {
    if (v.mode === 'of') return { rows: [[t('النتيجة'), fmt(percentOf(v.p, v.n), 4), { main: true }]] };
    if (v.mode === 'what') {
      const r = whatPercent(v.part, v.whole);
      return r == null ? ZERO : { rows: [[t('النسبة'), `${fmt(r, 2)}%`, { main: true }]] };
    }
    const r = change(v.from, v.to);
    return r == null ? ZERO : { rows: [[r < 0 ? t('نسبة النقص') : t('نسبة الزيادة'), `${fmt(Math.abs(r), 2)}%`, { main: true }], [t('الفرق'), fmt(v.to - v.from, 4)]] };
  },
});
