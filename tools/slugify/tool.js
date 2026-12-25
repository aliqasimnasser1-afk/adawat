import { textTool } from '../../js/ui.js';
import { slugify } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  input: t('العناوين (كل عنوان في سطر)'),
  output: t('الروابط'),
  placeholder: t('أفضل 10 أماكن في المدينة المنورة'),
  specs: [
    { id: 'sep', type: 'choice', label: t('الفاصل'), options: [['-', t('شرطة -')], ['_', t('شرطة سفلية _')]] },
    { id: 'arabic', type: 'check', label: t('إبقاء الحروف العربية'), value: true },
  ],
  run: (text, o) => text.split('\n').map((l) => slugify(l, o)).join('\n'),
});
