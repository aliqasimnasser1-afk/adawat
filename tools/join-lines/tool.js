import { textTool } from '../../js/ui.js';
import { joinLines, splitLine, SEPARATORS } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'العملية', options: [['join', 'دمج الأسطر'], ['split', 'تقسيم إلى أسطر']] },
    { id: 'sep', type: 'select', label: 'الفاصل', options: [['comma', 'فاصلة ,'], ['arabic', 'فاصلة عربية ،'], ['semicolon', 'فاصلة منقوطة ;'], ['pipe', 'خط عمودي |'], ['space', 'مسافة'], ['tab', 'مسافة جدولة Tab']] },
    { id: 'quote', type: 'select', label: 'علامات حول كل عنصر', options: [['', 'بدون'], ["'", "مفردة '"], ['"', 'مزدوجة "']], when: (v) => v.mode === 'join' },
  ],
  run: (text, { mode, sep, quote }) => (mode === 'join' ? joinLines(text, { sep: SEPARATORS[sep], quote }) : splitLine(text, { sep: SEPARATORS[sep] })),
});
