import { textTool } from '../../js/ui.js';
import { fileSize } from '../../js/format.js';
import { formatJson } from './logic.js';
import { t } from '../../js/i18n.js';

const bytes = (s) => fileSize(new TextEncoder().encode(s).length);

export default (root) => textTool(root, {
  ltr: true,
  input: 'JSON',
  placeholder: '{"name": "adawat"}',
  fileName: 'data.json',
  specs: [{ id: 'mode', type: 'choice', label: t('الشكل'), options: [['2', t('مسافتان')], ['4', t('4 مسافات')], ['tab', 'Tab'], ['min', t('مضغوط')]] }],
  run: (text, { mode }) => {
    const r = formatJson(text, mode);
    return r.error ? r : { text: r.text, info: t`JSON صحيح. الحجم: ${bytes(r.text)}.` };
  },
});
