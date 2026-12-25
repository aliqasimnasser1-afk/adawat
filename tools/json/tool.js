import { textTool } from '../../js/ui.js';
import { fileSize } from '../../js/format.js';
import { formatJson } from './logic.js';

const bytes = (s) => fileSize(new TextEncoder().encode(s).length);

export default (root) => textTool(root, {
  ltr: true,
  input: 'JSON',
  placeholder: '{"name": "adawat"}',
  fileName: 'data.json',
  specs: [{ id: 'mode', type: 'choice', label: 'الشكل', options: [['2', 'مسافتان'], ['4', '4 مسافات'], ['tab', 'Tab'], ['min', 'مضغوط']] }],
  run: (text, { mode }) => {
    const r = formatJson(text, mode);
    return r.error ? r : { text: r.text, info: `JSON صحيح. الحجم: ${bytes(r.text)}.` };
  },
});
