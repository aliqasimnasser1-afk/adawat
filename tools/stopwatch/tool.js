import { h, table, relabel } from '../../js/ui.js';
import { createWatch, clock } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const w = createWatch(() => performance.now());
  const face = h('p', { class: 'face', role: 'timer', dir: 'ltr' }, clock(0));
  const laps = h('div', { 'aria-live': 'polite' });
  const main = h('button', { type: 'button', class: 'btn', onclick: () => { if (w.running) w.pause(); else w.start(); draw(); } });
  const lap = h('button', { type: 'button', class: 'btn ghost', icon: 'flag', onclick: () => { w.lap(); draw(); } }, t('لفة'));
  const reset = h('button', { type: 'button', class: 'btn ghost', icon: 'rotate-ccw', onclick: () => { w.reset(); draw(); } }, t('تصفير'));
  const tick = () => { face.textContent = clock(w.elapsed()); if (w.running) requestAnimationFrame(tick); };
  const draw = () => {
    relabel(main, w.running ? 'pause' : 'play', w.running ? t('إيقاف') : w.elapsed() ? t('متابعة') : t('ابدأ'));
    lap.disabled = !w.running;
    reset.disabled = !w.elapsed();
    laps.replaceChildren(w.laps.length ? table([t('اللفة'), t('زمنها'), t('المجموع')], w.laps.map((l, i) => [String(i + 1), clock(l.split), clock(l.total)]).reverse()) : '');
    tick();
  };
  root.append(h('style', {}, '.face { font: 400 clamp(3rem, 14vw, 6rem)/1.2 var(--display); text-align: center; font-variant-numeric: tabular-nums; } .center { justify-content: center; }'),
    h('div', { class: 'result dial-face' }, face, h('div', { class: 'actions center' }, main, lap, reset)), laps);
  draw();
}
