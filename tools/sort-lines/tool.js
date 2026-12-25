import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { sortLines } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  placeholder: t('ضع كل عنصر في سطر'),
  input: t('القائمة'),
  specs: [
    { id: 'order', type: 'choice', label: t('الترتيب'), options: [['asc', t('أ إلى ي')], ['desc', t('ي إلى أ')], ['length', t('الأقصر أولًا')], ['reverse', t('عكس الترتيب')], ['none', t('بدون ترتيب')]] },
    { id: 'unique', type: 'check', label: t('حذف الأسطر المكررة'), value: true },
    { id: 'trim', type: 'check', label: t('حذف المسافات حول كل سطر'), value: true },
    { id: 'blank', type: 'check', label: t('حذف الأسطر الفارغة'), value: true },
  ],
  run: (text, o) => {
    const r = sortLines(text, o);
    return { text: r.text, info: t`عدد الأسطر: ${fmt(r.count)}. المكرر المحذوف: ${fmt(r.removed)}.` };
  },
});
