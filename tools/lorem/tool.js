import { generator } from '../../js/ui.js';
import { lorem } from './logic.js';

export default (root) => generator(root, {
  output: 'النص',
  again: 'نص آخر',
  specs: [
    { id: 'paragraphs', type: 'range', label: 'عدد الفقرات:', value: 3, min: 1, max: 20 },
    { id: 'sentences', type: 'range', label: 'الجمل في الفقرة:', value: 4, min: 1, max: 12 },
  ],
  run: (v) => lorem(v),
});
