import { textTool } from '../../js/ui.js';
import { fixKeyboard } from './logic.js';

export default (root) => textTool(root, {
  input: 'النص الملخبط',
  output: 'النص الصحيح',
  placeholder: 'hgsghl ugd;l',
  specs: [{ id: 'mode', type: 'choice', label: 'الاتجاه', options: [['auto', 'تلقائي'], ['ar', 'إلى العربية'], ['en', 'إلى الإنجليزية']] }],
  run: (text, { mode }) => {
    const r = fixKeyboard(text, mode);
    return { text: r.text, info: r.to === 'ar' ? 'حُوّل النص إلى العربية.' : 'حُوّل النص إلى الإنجليزية.' };
  },
});
