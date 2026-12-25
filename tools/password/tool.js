import { h, fields, resultRows, message } from '../../js/ui.js';
import { generate, strength, pools } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    if (!pools(v).length) return out.replaceChildren(message(t('اختر نوعًا واحدًا على الأقل من الرموز.'), 'error'));
    const s = strength(v.length, v);
    const rows = resultRows([[t('كلمة المرور'), generate(v.length, v), { main: true }], [t('القوة'), s.label]]);
    rows.querySelector('dd').dir = 'ltr';
    rows.querySelector('dd').classList.add('secret');
    out.replaceChildren(rows, h('button', { type: 'button', class: 'btn', icon: 'refresh-cw', onclick: () => update(form.read()) }, t('كلمة مرور جديدة')));
  };
  const form = fields([
    { id: 'length', type: 'range', label: t('الطول:'), value: 16, min: 8, max: 64 },
    { id: 'upper', type: 'check', label: t('حروف كبيرة A-Z'), value: true },
    { id: 'lower', type: 'check', label: t('حروف صغيرة a-z'), value: true },
    { id: 'digits', type: 'check', label: t('أرقام 0-9'), value: true },
    { id: 'symbols', type: 'check', label: t('رموز !@#'), value: true },
    { id: 'clear', type: 'check', label: t('بدون الرموز المتشابهة مثل O و0') },
  ], update);
  root.append(h('style', {}, '.rows .main dd.secret { font: 600 1.25rem/1.6 Consolas, Menlo, monospace; text-align: left; }'),
    h('div', { class: 'split' }, form.root, out),
    h('p', { class: 'note' }, t('تُنشأ الكلمة داخل جهازك ولا تُحفظ. احفظها في مدير كلمات المرور قبل إغلاق الصفحة.')));
  update(form.read());
}
