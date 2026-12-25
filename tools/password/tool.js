import { h, fields, resultRows, message } from '../../js/ui.js';
import { generate, strength, pools } from './logic.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    if (!pools(v).length) return out.replaceChildren(message('اختر نوعًا واحدًا على الأقل من الرموز.', 'error'));
    const s = strength(v.length, v);
    const rows = resultRows([['كلمة المرور', generate(v.length, v), { main: true }], ['القوة', s.label]]);
    rows.querySelector('dd').dir = 'ltr';
    rows.querySelector('dd').classList.add('secret');
    out.replaceChildren(rows, h('button', { type: 'button', class: 'btn', onclick: () => update(form.read()) }, 'كلمة مرور جديدة'));
  };
  const form = fields([
    { id: 'length', type: 'range', label: 'الطول:', value: 16, min: 8, max: 64 },
    { id: 'upper', type: 'check', label: 'حروف كبيرة A-Z', value: true },
    { id: 'lower', type: 'check', label: 'حروف صغيرة a-z', value: true },
    { id: 'digits', type: 'check', label: 'أرقام 0-9', value: true },
    { id: 'symbols', type: 'check', label: 'رموز !@#', value: true },
    { id: 'clear', type: 'check', label: 'بدون الرموز المتشابهة مثل O و0' },
  ], update);
  root.append(h('style', {}, '.rows .main dd.secret { font: 600 1.25rem/1.6 Consolas, Menlo, monospace; text-align: left; }'),
    h('div', { class: 'split' }, form.root, out),
    h('p', { class: 'note' }, 'تُنشأ الكلمة داخل جهازك ولا تُحفظ. احفظها في مدير كلمات المرور قبل إغلاق الصفحة.'));
  update(form.read());
}
