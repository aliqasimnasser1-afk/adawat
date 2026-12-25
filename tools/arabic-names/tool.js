import { textTool } from '../../js/ui.js';
import { nameToLatin } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  input: t('الأسماء بالعربي'),
  output: t('بالإنجليزي'),
  placeholder: t('محمد عبدالله القاسم'),
  run: (text) => {
    const r = nameToLatin(text);
    const some = [...new Set(r.guessed)].slice(0, 6).join(t('، '));
    return { text: r.text, info: some ? t`كتابة تقريبية، راجعها: ${some}.` : t('إذا كان الاسم مكتوبًا في الجواز فاعتمد كتابة الجواز.') };
  },
});
