import { h, fields, message, copyButton } from '../../js/ui.js';
import { remaining, toHash, fromHash } from './logic.js';

export default function mount(root) {
  const init = fromHash(location.hash);
  const title = h('h2');
  const cells = ['days', 'hours', 'minutes', 'seconds'].map((k, i) => {
    const n = h('strong', {}, '0');
    return { k, n, el: h('div', {}, n, h('span', {}, ['يوم', 'ساعة', 'دقيقة', 'ثانية'][i])) };
  });
  const state = h('div', { 'aria-live': 'polite' });
  const clock = h('div', { class: 'clock', hidden: true, role: 'timer' }, cells.map((c) => c.el));
  let target = null;
  const tick = () => {
    if (target == null) return;
    const r = remaining(target, Date.now());
    for (const c of cells) c.n.textContent = r[c.k];
    const text = r.past ? 'مضى على الموعد:' : 'باقي على الموعد:';
    if (state.textContent !== text) state.replaceChildren(message(text));
  };
  const share = h('div', { class: 'actions', hidden: true }, copyButton(() => location.href, 'نسخ رابط العداد'));
  const update = (v) => {
    const t = new Date(v.at).getTime();
    title.textContent = v.name;
    target = Number.isNaN(t) ? null : t;
    clock.hidden = share.hidden = target == null;
    if (target == null) state.replaceChildren(message('اختر التاريخ والوقت ويبدأ العد هنا.'));
    else { history.replaceState(null, '', toHash(v.name, v.at)); tick(); }
  };
  const form = fields([
    { id: 'name', type: 'text', label: 'اسم المناسبة', value: init.name, placeholder: 'بداية الإجازة' },
    { id: 'at', type: 'datetime-local', label: 'التاريخ والوقت', value: init.at },
  ], update);
  root.append(h('style', {}, `.clock { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; text-align: center; margin-top: 12px; }
    .clock strong { display: block; font: 400 clamp(2rem, 8vw, 3.6rem)/1.2 var(--display); font-variant-numeric: tabular-nums; } .clock span { color: var(--soft); }`),
  form.root, h('div', { class: 'result' }, title, state, clock), share);
  update(form.read());
  setInterval(tick, 1000);
}
