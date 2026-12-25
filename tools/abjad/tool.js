import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { abjad, letterValues } from './logic.js';

export default (root) => calculator(root, {
  specs: [{ id: 'text', type: 'textarea', label: 'الكلمة أو البيت', rows: 4 }],
  compute: ({ text }) => {
    const words = text.split(/\s+/).filter((w) => letterValues(w).length);
    if (!words.length) return { idle: 'اكتب كلمة عربية وتظهر قيمتها هنا.' };
    return { rows: [['المجموع', fmt(abjad(text)), { main: true }],
      ...(words.length === 1 ? letterValues(words[0]) : words.slice(0, 40).map((w) => [w, abjad(w)])).map(([k, v]) => [k, fmt(v)])] };
  },
  note: 'الحساب بالترتيب المشرقي. الهمزة تُحسب 1، والتاء المربوطة 5، والألف المقصورة 10.',
});
