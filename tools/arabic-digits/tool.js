import { textTool } from '../../js/ui.js';
import { convertDigits } from './logic.js';

export default (root) => textTool(root, {
  placeholder: 'الصق نصًا فيه أرقام',
  specs: [
    { id: 'to', type: 'choice', label: 'حوّل الأرقام إلى', options: [['latin', '0123'], ['arabic', '٠١٢٣'], ['persian', '۰۱۲۳']] },
    { id: 'sep', type: 'check', label: 'تحويل الفواصل العشرية وفواصل الآلاف أيضًا', value: true },
  ],
  run: (text, { to, sep }) => convertDigits(text, to, sep),
});
