import { textTool } from '../../js/ui.js';
import { convertDigits } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  placeholder: t('الصق نصًا فيه أرقام'),
  specs: [
    { id: 'to', type: 'choice', label: t('حوّل الأرقام إلى'), options: [['latin', '0123'], ['arabic', '٠١٢٣'], ['persian', '۰۱۲۳']] },
    { id: 'sep', type: 'check', label: t('تحويل الفواصل العشرية وفواصل الآلاف أيضًا'), value: true },
  ],
  run: (text, { to, sep }) => convertDigits(text, to, sep),
});
