import { textTool } from '../../js/ui.js';
import { wrapLines } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'before', type: 'text', label: 'في بداية السطر', placeholder: '- ' },
    { id: 'after', type: 'text', label: 'في نهاية السطر', placeholder: '؛' },
    { id: 'skipBlank', type: 'check', label: 'تجاهل الأسطر الفارغة', value: true },
  ],
  run: (text, o) => wrapLines(text, o),
});
