import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { extract } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'kind', type: 'choice', label: t('استخرج'), options: [['links', t('الروابط')], ['emails', t('الإيميلات')], ['phones', t('أرقام الجوال')], ['numbers', t('كل الأرقام')], ['hashtags', t('الهاشتاقات')], ['mentions', t('الحسابات @')]] },
    { id: 'unique', type: 'check', label: t('بدون تكرار'), value: true },
  ],
  run: (text, { kind, unique }) => {
    const list = extract(text, kind, unique);
    return { text: list.join('\n'), info: list.length ? t`عدد النتائج: ${fmt(list.length)}.` : t('لم نجد شيئًا من هذا النوع في النص.') };
  },
});
