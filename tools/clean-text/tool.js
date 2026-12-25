import { textTool } from '../../js/ui.js';
import { cleanText } from './logic.js';
import { fmt } from '../../js/format.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'spaces', type: 'check', label: 'حذف المسافات الزائدة', value: true },
    { id: 'blank', type: 'check', label: 'حذف الأسطر الفارغة', value: true },
    { id: 'hidden', type: 'check', label: 'حذف الرموز المخفية', value: true },
    { id: 'punctuation', type: 'check', label: 'تصحيح علامات الترقيم العربية' },
    { id: 'links', type: 'check', label: 'حذف الروابط' },
    { id: 'emoji', type: 'check', label: 'حذف الإيموجي' },
    { id: 'join', type: 'check', label: 'دمج الأسطر في سطر واحد' },
  ],
  run: (text, o) => {
    const s = cleanText(text, o);
    const removed = [...text].length - [...s].length;
    return { text: s, info: removed > 0 ? `نقص النص ${fmt(removed)} من الرموز.` : 'النص نظيف حسب الخيارات المحددة.' };
  },
});
