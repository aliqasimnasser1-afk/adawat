import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { extract } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'kind', type: 'choice', label: 'استخرج', options: [['links', 'الروابط'], ['emails', 'الإيميلات'], ['phones', 'أرقام الجوال'], ['numbers', 'كل الأرقام'], ['hashtags', 'الهاشتاقات'], ['mentions', 'الحسابات @']] },
    { id: 'unique', type: 'check', label: 'بدون تكرار', value: true },
  ],
  run: (text, { kind, unique }) => {
    const list = extract(text, kind, unique);
    return { text: list.join('\n'), info: list.length ? `عدد النتائج: ${fmt(list.length)}.` : 'لم نجد شيئًا من هذا النوع في النص.' };
  },
});
