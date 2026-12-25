import { textTool } from '../../js/ui.js';
import { slugify } from './logic.js';

export default (root) => textTool(root, {
  input: 'العناوين (كل عنوان في سطر)',
  output: 'الروابط',
  placeholder: 'أفضل 10 أماكن في المدينة المنورة',
  specs: [
    { id: 'sep', type: 'choice', label: 'الفاصل', options: [['-', 'شرطة -'], ['_', 'شرطة سفلية _']] },
    { id: 'arabic', type: 'check', label: 'إبقاء الحروف العربية', value: true },
  ],
  run: (text, o) => text.split('\n').map((l) => slugify(l, o)).join('\n'),
});
