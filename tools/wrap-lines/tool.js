import { textTool } from '../../js/ui.js';
import { wrapLines } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'before', type: 'text', label: t('في بداية السطر'), placeholder: '- ' },
    { id: 'after', type: 'text', label: t('في نهاية السطر'), placeholder: t('؛') },
    { id: 'skipBlank', type: 'check', label: t('تجاهل الأسطر الفارغة'), value: true },
  ],
  run: (text, o) => wrapLines(text, o),
});
