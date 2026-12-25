import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { wordFrequency } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  output: t('الكلمات (جاهزة للصق في Excel)'),
  fileName: 'words.txt',
  specs: [
    { id: 'min', type: 'range', label: t('أقل تكرار:'), value: 1, min: 1, max: 20 },
    { id: 'minLength', type: 'range', label: t('أقل عدد حروف:'), value: 3, min: 1, max: 10 },
  ],
  run: (text, o) => {
    const r = wordFrequency(text, o);
    return { text: r.list.map(([w, n]) => `${w}\t${n}`).join('\n'), info: t`مجموع الكلمات: ${fmt(r.total)}. المعروض: ${fmt(r.list.length)}.` };
  },
});
