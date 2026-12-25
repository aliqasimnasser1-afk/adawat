import { h, fields, message, resultRows } from '../../js/ui.js';
import { parseColor, toHex, toHsl, contrast } from './logic.js';
import { t } from '../../js/i18n.js';

const verdict = (r) => (r >= 7 ? t('ممتاز لكل النصوص') : r >= 4.5 ? t('مناسب لكل النصوص') : r >= 3 ? t('للعناوين الكبيرة فقط') : t('صعب القراءة'));

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    const fg = parseColor(v.fg);
    const bg = parseColor(v.bg);
    if (fg) picker.set('fgPick', toHex(fg));
    if (bg) picker.set('bgPick', toHex(bg));
    if (!fg || !bg) return out.replaceChildren(message(t`اكتب ${fg ? t('لون الخلفية') : t('لون النص')} مثل ‎#1d3fbb أو rgb(29, 63, 187).`, 'error'));
    const r = contrast(fg, bg);
    const sample = h('p', { class: 'sample' }, t('نص تجريبي بهذا اللون'));
    sample.style.color = toHex(fg);
    sample.style.background = toHex(bg);
    const [hue, s, l] = toHsl(fg);
    out.replaceChildren(sample, resultRows([
      [t('التباين'), `${Math.floor(r * 100) / 100}:1`, { main: true }],
      [t('الوضوح'), verdict(r)],
      ['HEX', toHex(fg)], ['RGB', `rgb(${fg.join(', ')})`], ['HSL', `hsl(${hue}, ${s}%, ${l}%)`]]));
  };
  const picker = fields([
    { id: 'fgPick', type: 'color', label: t('اختر لون النص'), value: '#1d3fbb' },
    { id: 'bgPick', type: 'color', label: t('اختر لون الخلفية'), value: '#ffffff' },
  ], (v) => { codes.set('fg', v.fgPick); codes.set('bg', v.bgPick); update(codes.read()); });
  const codes = fields([
    { id: 'fg', type: 'text', label: t('كود لون النص'), value: '#1d3fbb', ltr: true },
    { id: 'bg', type: 'text', label: t('كود لون الخلفية'), value: '#ffffff', ltr: true },
  ], update);
  root.append(h('style', {}, '.sample { padding: 18px; border-radius: 6px; font-size: 1.25rem; margin-bottom: 16px; border: 1px solid var(--line); }'),
    h('div', { class: 'split' }, h('div', { class: 'work-inner' }, picker.root, codes.root), out));
  update(codes.read());
}
