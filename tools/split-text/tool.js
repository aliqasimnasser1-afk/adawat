import { h, fields, message } from '../../js/ui.js';
import { splitText } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('ol', { class: 'files', 'aria-live': 'polite' });
  const info = h('div');
  const update = (v) => {
    out.replaceChildren();
    if (!Number.isInteger(v.max) || v.max < 20) return info.replaceChildren(message(t('اكتب حدًا من 20 حرفًا وأكثر.'), 'error'));
    const parts = splitText(v.text, v.max, v.numbered);
    info.replaceChildren(message(parts.length ? t`عدد الأجزاء: ${parts.length}.` : t('اكتب النص وتظهر الأجزاء هنا.')));
    out.append(...parts.map((p) => {
      return h('li', {}, h('div', { class: 'file-name part', dir: 'auto' }, p));
    }));
  };
  const form = fields([
    { id: 'text', type: 'textarea', label: t('النص الطويل'), wide: true },
    { id: 'max', type: 'number', label: t('أقصى عدد حروف للجزء'), value: 280 },
    { id: 'numbered', type: 'check', label: t('ترقيم الأجزاء (1/3)'), value: true },
  ], update);
  root.append(form.root, info, out, h('p', { class: 'note' }, t('اضغط على أي جزء ليتحدد كاملًا.')));
  update(form.read());
}
