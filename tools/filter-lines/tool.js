import { textTool } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { filterLines } from './logic.js';

export default (root) => textTool(root, {
  specs: [
    { id: 'words', type: 'text', label: 'الكلمات', placeholder: 'الرياض، جدة', hint: 'افصل بين الكلمات بفاصلة', wide: true },
    { id: 'action', type: 'choice', label: 'الأسطر التي فيها الكلمة', options: [['keep', 'أبقها'], ['drop', 'احذفها']] },
    { id: 'match', type: 'choice', label: 'عند كتابة أكثر من كلمة', options: [['any', 'تكفي واحدة'], ['all', 'لازم كلها']] },
  ],
  run: (text, { words, action, match }) => {
    const r = filterLines(text, { words, keep: action === 'keep', match });
    return { text: r.lines.join('\n'), info: words.trim() ? `الباقي ${fmt(r.lines.length)} والمحذوف ${fmt(r.removed)}.` : 'اكتب كلمة للتصفية.' };
  },
});
