import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { findReplace } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'find', type: 'text', label: 'ابحث عن' },
    { id: 'replace', type: 'text', label: 'استبدله بـ', hint: 'اتركه فارغًا للحذف' },
    { id: 'whole', type: 'check', label: 'كلمة كاملة فقط' },
    { id: 'matchCase', type: 'check', label: 'مراعاة حالة الحروف الإنجليزية' },
    { id: 'regex', type: 'check', label: 'تعبير نمطي (Regex)' },
  ],
  run: (text, o) => {
    const r = findReplace(text, o);
    return r.error ? r : { text: r.text, info: o.find ? `عدد مرات الاستبدال: ${fmt(r.count)}.` : 'اكتب الكلمة التي تريد استبدالها.' };
  },
});
