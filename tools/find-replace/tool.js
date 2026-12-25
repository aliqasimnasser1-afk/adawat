import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { findReplace } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'find', type: 'text', label: t('ابحث عن') },
    { id: 'replace', type: 'text', label: t('استبدله بـ'), hint: t('اتركه فارغًا للحذف') },
    { id: 'whole', type: 'check', label: t('كلمة كاملة فقط') },
    { id: 'matchCase', type: 'check', label: t('مراعاة حالة الحروف الإنجليزية') },
    { id: 'regex', type: 'check', label: t('تعبير نمطي (Regex)') },
  ],
  run: (text, o) => {
    const r = findReplace(text, o);
    return r.error ? r : { text: r.text, info: o.find ? t`عدد مرات الاستبدال: ${fmt(r.count)}.` : t('اكتب الكلمة التي تريد استبدالها.') };
  },
});
