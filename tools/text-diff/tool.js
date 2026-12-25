import { h, fields, message } from '../../js/ui.js';
import { diff } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const area = (id, label) => {
    const el = h('textarea', { id, rows: '9', dir: 'auto', oninput: () => update() });
    return [el, h('div', { class: 'field' }, h('label', { for: id }, label), el)];
  };
  const [a, boxA] = area('a', t('النص القديم'));
  const [b, boxB] = area('b', t('النص الجديد'));
  const out = h('div', { class: 'result diff', dir: 'auto', 'aria-live': 'polite' });
  const form = fields([{ id: 'by', type: 'choice', label: t('المقارنة حسب'), options: [['word', t('الكلمات')], ['line', t('الأسطر')]] }], () => update());
  const update = () => {
    if (!a.value && !b.value) return out.replaceChildren(message(t('الصق النصين وتظهر الفروق هنا.')));
    const parts = diff(a.value, b.value, form.read().by);
    if (!parts) return out.replaceChildren(message(t('النصان طويلان جدًا للمقارنة بالكلمات. اختر المقارنة حسب الأسطر أو قسّم النص.'), 'error'));
    if (parts.every((p) => p.type === 'same')) return out.replaceChildren(message(t('النصان متطابقان.')));
    out.replaceChildren(
      h('p', { class: 'note' }, h('ins', {}, t('مضاف')), ' ', h('del', {}, t('محذوف'))),
      h('div', { class: 'diff-text' }, parts.map((p) => (p.type === 'same' ? p.text : h(p.type === 'add' ? 'ins' : 'del', {}, p.text)))));
  };
  root.append(h('style', {}, `
    .diff-text { white-space: pre-wrap; overflow-wrap: anywhere; margin-top: 12px; line-height: 2.1; }
    .diff ins, .diff del { padding: 2px 4px; border-radius: 4px; color: #101b3d; }
    .diff ins { background: #8fe3c3; text-decoration: none; }
    .diff del { background: #ffb3a1; }`),
  form.root, h('div', { class: 'split' }, boxA, boxB), out);
  update();
}
