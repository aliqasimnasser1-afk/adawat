import { textTool } from '../../js/ui.js';
import { cleanText } from './logic.js';
import { fmt } from '../../js/format.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'spaces', type: 'check', label: t('حذف المسافات الزائدة'), value: true },
    { id: 'blank', type: 'check', label: t('حذف الأسطر الفارغة'), value: true },
    { id: 'hidden', type: 'check', label: t('حذف الرموز المخفية'), value: true },
    { id: 'punctuation', type: 'check', label: t('تصحيح علامات الترقيم العربية') },
    { id: 'links', type: 'check', label: t('حذف الروابط') },
    { id: 'emoji', type: 'check', label: t('حذف الإيموجي') },
    { id: 'join', type: 'check', label: t('دمج الأسطر في سطر واحد') },
  ],
  run: (text, o) => {
    const s = cleanText(text, o);
    const removed = [...text].length - [...s].length;
    return { text: s, info: removed > 0 ? t`نقص النص ${fmt(removed)} من الرموز.` : t('النص نظيف حسب الخيارات المحددة.') };
  },
});
