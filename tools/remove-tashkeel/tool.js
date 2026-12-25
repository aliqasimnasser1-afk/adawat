import { textTool } from '../../js/ui.js';
import { removeTashkeel } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  placeholder: t('الصق النص المشكّل هنا'),
  specs: [
    { id: 'tatweel', type: 'check', label: t('حذف التطويل (ـــ)'), value: true },
    { id: 'hamza', type: 'check', label: t('توحيد الألف: أ إ آ إلى ا') },
    { id: 'taa', type: 'check', label: t('تحويل ة إلى ه') },
    { id: 'yaa', type: 'check', label: t('تحويل ى إلى ي') },
  ],
  run: removeTashkeel,
});
