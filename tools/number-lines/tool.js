import { textTool } from '../../js/ui.js';
import { numberLines } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'start', type: 'number', label: 'ابدأ من', value: 1 },
    { id: 'style', type: 'select', label: 'الشكل', options: [['. ', '1.'], [') ', '1)'], ['- ', '1-'], ['\t', 'رقم ثم Tab']] },
    { id: 'digits', type: 'choice', label: 'الأرقام', options: [['latin', '123'], ['arabic', '١٢٣']] },
    { id: 'skipBlank', type: 'check', label: 'تجاهل الأسطر الفارغة', value: true },
  ],
  run: (text, o) => (Number.isInteger(o.start) ? numberLines(text, o) : { error: 'اكتب رقمًا صحيحًا في خانة «ابدأ من».' }),
});
