import { textTool } from '../../js/ui.js';
import { joinLines, splitLine, SEPARATORS } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'mode', type: 'choice', label: t('العملية'), options: [['join', t('دمج الأسطر')], ['split', t('تقسيم إلى أسطر')]] },
    { id: 'sep', type: 'select', label: t('الفاصل'), options: [['comma', t('فاصلة ,')], ['arabic', t('فاصلة عربية ،')], ['semicolon', t('فاصلة منقوطة ;')], ['pipe', t('خط عمودي |')], ['space', t('مسافة')], ['tab', t('مسافة جدولة Tab')]] },
    { id: 'quote', type: 'select', label: t('علامات حول كل عنصر'), options: [['', t('بدون')], ["'", t("مفردة '")], ['"', t('مزدوجة "')]], when: (v) => v.mode === 'join' },
  ],
  run: (text, { mode, sep, quote }) => (mode === 'join' ? joinLines(text, { sep: SEPARATORS[sep], quote }) : splitLine(text, { sep: SEPARATORS[sep] })),
});
