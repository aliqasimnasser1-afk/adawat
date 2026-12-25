import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { filterLines } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'words', type: 'text', label: t('الكلمات'), placeholder: t('الرياض، جدة'), hint: t('افصل بين الكلمات بفاصلة'), wide: true },
    { id: 'action', type: 'choice', label: t('الأسطر التي فيها الكلمة'), options: [['keep', t('أبقها')], ['drop', t('احذفها')]] },
    { id: 'match', type: 'choice', label: t('عند كتابة أكثر من كلمة'), options: [['any', t('تكفي واحدة')], ['all', t('لازم كلها')]] },
  ],
  run: (text, { words, action, match }) => {
    const r = filterLines(text, { words, keep: action === 'keep', match });
    return { text: r.lines.join('\n'), info: words.trim() ? t`الباقي ${fmt(r.lines.length)} والمحذوف ${fmt(r.removed)}.` : t('اكتب كلمة للتصفية.') };
  },
});
