import { h, fields, message, resultRows } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { evaluate } from './logic.js';
import { t } from '../../js/i18n.js';

const KEYS = ['sin(', 'cos(', 'tan(', '(', ')', 'log(', 'ln(', '√(', '^', '!', '7', '8', '9', '÷', '%', '4', '5', '6', '×', 'π', '1', '2', '3', '−', 'e', '0', '.', 'C', '+', '⌫'];
const NAMES = { C: t('مسح الكل'), '⌫': t('حذف حرف'), '√(': t('جذر'), '^': t('أس'), '!': t('مضروب'), '÷': t('قسمة'), '×': t('ضرب'), '−': t('ناقص'), '+': t('زائد') };

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    if (!v.x.trim()) return out.replaceChildren(message(t('اكتب المعادلة أو استخدم الأزرار.')));
    const r = evaluate(v.x, { degrees: v.angle === 'deg' });
    out.replaceChildren(r.error ? message(r.error, 'error') : resultRows([[t('النتيجة'), Math.abs(r.value) >= 1e15 || (r.value && Math.abs(r.value) < 1e-9) ? r.value.toExponential(8) : fmt(r.value, 10), { main: true }]]));
  };
  const form = fields([
    { id: 'x', type: 'text', label: t('المعادلة'), ltr: true, placeholder: '2(3+4)^2 + sqrt(16)', wide: true },
    { id: 'angle', type: 'choice', label: t('الزوايا'), options: [['deg', t('درجات')], ['rad', t('راديان')]] }], update);
  const press = (k) => {
    const el = form.els.x;
    const [a, b] = [el.selectionStart ?? el.value.length, el.selectionEnd ?? el.value.length];
    if (k === 'C') el.value = '';
    else if (k === '⌫') { const from = a === b ? Math.max(0, a - 1) : a; el.setRangeText('', from, b, 'end'); } else el.setRangeText(k, a, b, 'end');
    update(form.read());
  };
  root.append(h('style', {}, '.keys { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; } .keys .btn { padding: 8px 2px; background: var(--page); }'),
    h('div', { class: 'split' }, h('div', { class: 'work-inner' }, form.root, out),
      h('div', { class: 'keys', dir: 'ltr' }, KEYS.map((k) => h('button', { type: 'button', class: 'btn ghost', 'aria-label': NAMES[k], onclick: () => press(k) }, k.replace('(', k.length > 1 ? '' : '('))))));
  update(form.read());
}
