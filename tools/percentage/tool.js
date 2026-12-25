import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { percentOf, whatPercent, change } from './logic.js';

const is = (m) => (v) => v.mode === m;
const ZERO = { error: 'لا يمكن حساب النسبة من صفر.' };

export default (root) => calculator(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'ماذا تريد أن تحسب؟', options: [['of', 'نسبة من رقم'], ['what', 'رقم كنسبة من رقم'], ['change', 'نسبة التغير']] },
    { id: 'p', type: 'number', label: 'النسبة', suffix: '%', placeholder: '20', when: is('of') },
    { id: 'n', type: 'number', label: 'من الرقم', placeholder: '350', when: is('of') },
    { id: 'part', type: 'number', label: 'الجزء', placeholder: '45', when: is('what') },
    { id: 'whole', type: 'number', label: 'الكل', placeholder: '60', when: is('what') },
    { id: 'from', type: 'number', label: 'القيمة القديمة', placeholder: '80', when: is('change') },
    { id: 'to', type: 'number', label: 'القيمة الجديدة', placeholder: '100', when: is('change') },
  ],
  compute: (v) => {
    if (v.mode === 'of') return { rows: [['النتيجة', fmt(percentOf(v.p, v.n), 4), { main: true }]] };
    if (v.mode === 'what') {
      const r = whatPercent(v.part, v.whole);
      return r == null ? ZERO : { rows: [['النسبة', `${fmt(r, 2)}%`, { main: true }]] };
    }
    const r = change(v.from, v.to);
    return r == null ? ZERO : { rows: [[r < 0 ? 'نسبة النقص' : 'نسبة الزيادة', `${fmt(Math.abs(r), 2)}%`, { main: true }], ['الفرق', fmt(v.to - v.from, 4)]] };
  },
});
