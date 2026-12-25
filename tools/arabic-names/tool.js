import { textTool } from '../../js/ui.js';
import { nameToLatin } from './logic.js';

export default (root) => textTool(root, {
  input: 'الأسماء بالعربي',
  output: 'بالإنجليزي',
  placeholder: 'محمد عبدالله القاسم',
  run: (text) => {
    const r = nameToLatin(text);
    const some = [...new Set(r.guessed)].slice(0, 6).join('، ');
    return { text: r.text, info: some ? `كتابة تقريبية، راجعها: ${some}.` : 'إذا كان الاسم مكتوبًا في الجواز فاعتمد كتابة الجواز.' };
  },
});
