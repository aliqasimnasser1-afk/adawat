import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { sortLines } from './logic.js';

export default (root) => textTool(root, {
  placeholder: 'ضع كل عنصر في سطر',
  input: 'القائمة',
  specs: [
    { id: 'order', type: 'choice', label: 'الترتيب', options: [['asc', 'أ إلى ي'], ['desc', 'ي إلى أ'], ['length', 'الأقصر أولًا'], ['reverse', 'عكس الترتيب'], ['none', 'بدون ترتيب']] },
    { id: 'unique', type: 'check', label: 'حذف الأسطر المكررة', value: true },
    { id: 'trim', type: 'check', label: 'حذف المسافات حول كل سطر', value: true },
    { id: 'blank', type: 'check', label: 'حذف الأسطر الفارغة', value: true },
  ],
  run: (text, o) => {
    const r = sortLines(text, o);
    return { text: r.text, info: `عدد الأسطر: ${fmt(r.count)}. المكرر المحذوف: ${fmt(r.removed)}.` };
  },
});
