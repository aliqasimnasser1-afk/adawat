import { textTool } from '../../js/ui.js';
import { fixKeyboard } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  input: t('النص الملخبط'),
  output: t('النص الصحيح'),
  placeholder: 'hgsghl ugd;l',
  specs: [{ id: 'mode', type: 'choice', label: t('الاتجاه'), options: [['auto', t('تلقائي')], ['ar', t('إلى العربية')], ['en', t('إلى الإنجليزية')]] }],
  run: (text, { mode }) => {
    const r = fixKeyboard(text, mode);
    return { text: r.text, info: r.to === 'ar' ? t('حُوّل النص إلى العربية.') : t('حُوّل النص إلى الإنجليزية.') };
  },
});
