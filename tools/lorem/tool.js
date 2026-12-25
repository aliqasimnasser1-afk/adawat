import { generator } from '../../js/ui.js';
import { lorem } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => generator(root, {
  output: t('النص'),
  again: t('نص آخر'),
  specs: [
    { id: 'paragraphs', type: 'range', label: t('عدد الفقرات:'), value: 3, min: 1, max: 20 },
    { id: 'sentences', type: 'range', label: t('الجمل في الفقرة:'), value: 4, min: 1, max: 12 },
  ],
  run: (v) => lorem(v),
});
