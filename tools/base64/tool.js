import { textTool } from '../../js/ui.js';
import { encode, decode } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('العملية'), options: [['encode', t('نص إلى Base64')], ['decode', t('Base64 إلى نص')]] },
    { id: 'url', type: 'check', label: t('صيغة آمنة للروابط'), when: (v) => v.mode === 'encode' },
  ],
  run: (text, { mode, url }) => {
    if (mode === 'encode') return encode(text, url);
    const s = decode(text);
    return s == null ? { error: t('هذا ليس نص Base64 صالحًا. تأكد أنك نسخته كاملًا.') } : s;
  },
});
