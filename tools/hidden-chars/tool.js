import { h, fields, message, table, copyButton } from '../../js/ui.js';
import { findHidden, removeHidden } from './logic.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = ({ text }) => {
    const list = findHidden(text);
    if (!text) return out.replaceChildren(message('الصق النص وتظهر الرموز المخفية هنا.'));
    if (!list.length) return out.replaceChildren(message('النص نظيف، لا توجد فيه رموز مخفية.'));
    out.replaceChildren(
      table(['الرمز', 'الكود', 'العدد', 'سطر:حرف'], list.map((e) => [e.name, e.code, String(e.count), e.places.join('، ') + (e.count > 5 ? '...' : '')])),
      h('div', { class: 'actions' }, copyButton(() => removeHidden(text), 'نسخ النص بدونها')));
  };
  const form = fields([{ id: 'text', type: 'textarea', label: 'النص', rows: 10 }], update);
  root.append(h('div', { class: 'split' }, form.root, out), h('p', { class: 'note' }, 'التطويل ومسافة Tab يظهران في الجدول ولا يُحذفان عند النسخ.'));
  update(form.read());
}
