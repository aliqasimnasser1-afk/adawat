import { h, fields, copyButton, message } from '../../js/ui.js';
import { splitText } from './logic.js';

export default function mount(root) {
  const out = h('ol', { class: 'files', 'aria-live': 'polite' });
  const info = h('div');
  const update = (v) => {
    out.replaceChildren();
    if (!Number.isInteger(v.max) || v.max < 20) return info.replaceChildren(message('اكتب حدًا من 20 حرفًا وأكثر.', 'error'));
    const parts = splitText(v.text, v.max, v.numbered);
    info.replaceChildren(message(parts.length ? `عدد الأجزاء: ${parts.length}.` : 'اكتب النص وتظهر الأجزاء هنا.'));
    out.append(...parts.map((p) => {
      const body = h('div', { class: 'file-name', dir: 'auto' }, p);
      body.style.whiteSpace = 'pre-wrap';
      return h('li', {}, body, copyButton(() => p));
    }));
  };
  const form = fields([
    { id: 'text', type: 'textarea', label: 'النص الطويل', wide: true },
    { id: 'max', type: 'number', label: 'أقصى عدد حروف للجزء', value: 280 },
    { id: 'numbered', type: 'check', label: 'ترقيم الأجزاء (1/3)', value: true },
  ], update);
  root.append(form.root, info, out);
  update(form.read());
}
