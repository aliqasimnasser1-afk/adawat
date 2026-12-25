import { textTool } from '../../js/ui.js';
import { removeTashkeel } from './logic.js';

export default (root) => textTool(root, {
  placeholder: 'الصق النص المشكّل هنا',
  specs: [
    { id: 'tatweel', type: 'check', label: 'حذف التطويل (ـــ)', value: true },
    { id: 'hamza', type: 'check', label: 'توحيد الألف: أ إ آ إلى ا' },
    { id: 'taa', type: 'check', label: 'تحويل ة إلى ه' },
    { id: 'yaa', type: 'check', label: 'تحويل ى إلى ي' },
  ],
  run: removeTashkeel,
});
