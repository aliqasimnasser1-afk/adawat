import { textTool } from '../../js/ui.js';
import { numberLines } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'start', type: 'number', label: t('ابدأ من'), value: 1 },
    { id: 'style', type: 'select', label: t('الشكل'), options: [['. ', '1.'], [') ', '1)'], ['- ', '1-'], ['\t', t('رقم ثم Tab')]] },
    { id: 'digits', type: 'choice', label: t('الأرقام'), options: [['latin', '123'], ['arabic', '١٢٣']] },
    { id: 'skipBlank', type: 'check', label: t('تجاهل الأسطر الفارغة'), value: true },
  ],
  run: (text, o) => (Number.isInteger(o.start) ? numberLines(text, o) : { error: t('اكتب رقمًا صحيحًا في خانة «ابدأ من».') }),
});
