import { textTool } from '../../js/ui.js';
import { encode, decode } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'mode', type: 'choice', label: 'العملية', options: [['encode', 'نص إلى Base64'], ['decode', 'Base64 إلى نص']] },
    { id: 'url', type: 'check', label: 'صيغة آمنة للروابط', when: (v) => v.mode === 'encode' },
  ],
  run: (text, { mode, url }) => {
    if (mode === 'encode') return encode(text, url);
    const s = decode(text);
    return s == null ? { error: 'هذا ليس نص Base64 صالحًا. تأكد أنك نسخته كاملًا.' } : s;
  },
});
