import { h, table } from '../../js/ui.js';
import { createWatch, clock } from './logic.js';

export default function mount(root) {
  const w = createWatch(() => performance.now());
  const face = h('p', { class: 'face', role: 'timer', dir: 'ltr' }, clock(0));
  const laps = h('div', { 'aria-live': 'polite' });
  const main = h('button', { type: 'button', class: 'btn', onclick: () => { if (w.running) w.pause(); else w.start(); draw(); } });
  const lap = h('button', { type: 'button', class: 'btn ghost', onclick: () => { w.lap(); draw(); } }, 'لفة');
  const reset = h('button', { type: 'button', class: 'btn ghost', onclick: () => { w.reset(); draw(); } }, 'تصفير');
  const tick = () => { face.textContent = clock(w.elapsed()); if (w.running) requestAnimationFrame(tick); };
  const draw = () => {
    main.textContent = w.running ? 'إيقاف' : w.elapsed() ? 'متابعة' : 'ابدأ';
    lap.disabled = !w.running;
    reset.disabled = !w.elapsed();
    laps.replaceChildren(w.laps.length ? table(['اللفة', 'زمنها', 'المجموع'], w.laps.map((l, i) => [String(i + 1), clock(l.split), clock(l.total)]).reverse()) : '');
    tick();
  };
  root.append(h('style', {}, '.face { font: 400 clamp(3rem, 14vw, 6rem)/1.2 var(--display); text-align: center; font-variant-numeric: tabular-nums; } .center { justify-content: center; }'),
    h('div', { class: 'result' }, face, h('div', { class: 'actions center' }, main, lap, reset)), laps);
  draw();
}
