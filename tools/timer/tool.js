import { h, fields, message, relabel } from '../../js/ui.js';
import { mmss, toMs } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const pageTitle = document.title;
  let audio;
  let endAt = null;
  let left = 0;
  let handle;
  const face = h('p', { class: 'face', role: 'timer', dir: 'ltr' });
  const info = h('div', { 'aria-live': 'assertive' });

  const beep = () => {
    if (!audio) return;
    for (let i = 0; i < 6; i++) {
      const o = audio.createOscillator();
      const g = audio.createGain();
      const t = audio.currentTime + i * 0.5;
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.25, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.36);
    }
  };
  const draw = () => {
    face.textContent = mmss(left);
    document.title = endAt ? t`${mmss(left)} | مؤقت` : pageTitle;
    relabel(main, endAt ? 'pause' : 'play', endAt ? t('إيقاف مؤقت') : left ? t('متابعة') : t('ابدأ'));
    reset.disabled = !endAt && !left;
  };
  const stop = () => { clearInterval(handle); endAt = null; };
  const tick = () => {
    left = Math.max(0, endAt - Date.now());
    if (!left) { stop(); beep(); info.replaceChildren(message(t('انتهى الوقت.'))); navigator.vibrate?.([300, 150, 300]); }
    draw();
  };
  const run = (ms) => {
    audio ??= new AudioContext(); // المتصفح يسمح بالصوت بعد ضغطة المستخدم فقط
    audio.resume();
    info.replaceChildren();
    endAt = Date.now() + ms;
    clearInterval(handle);
    handle = setInterval(tick, 200);
    tick();
  };
  const main = h('button', { type: 'button', class: 'btn', onclick: () => {
    if (endAt) { stop(); return draw(); }
    const ms = left || toMs(form.read());
    if (!(ms > 0 && ms <= 360000000)) return info.replaceChildren(message(t('اكتب مدة أكبر من صفر.'), 'error'));
    run(ms);
  } });
  const reset = h('button', { type: 'button', class: 'btn ghost', icon: 'x', onclick: () => { stop(); left = 0; info.replaceChildren(); draw(); } }, t('إلغاء'));
  const form = fields([{ id: 'h', type: 'number', label: t('ساعات'), value: 0 }, { id: 'm', type: 'number', label: t('دقائق'), value: 5 }, { id: 's', type: 'number', label: t('ثوانٍ'), value: 0 }], () => { if (!endAt) { left = 0; draw(); } });
  root.append(h('style', {}, '.face { font: 400 clamp(3rem, 14vw, 6rem)/1.2 var(--display); text-align: center; font-variant-numeric: tabular-nums; } .center { justify-content: center; } .hms .fields { grid-template-columns: repeat(3, 1fr); }'),
    h('div', { class: 'hms' }, form.root),
    h('div', { class: 'actions' }, [1, 3, 5, 10, 25, 45].map((m) => h('button', { type: 'button', class: 'btn ghost', onclick: () => { left = 0; run(m * 60000); } }, t`${m} د`))),
    h('div', { class: 'result dial-face' }, face, h('div', { class: 'actions center' }, main, reset), info),
    h('p', { class: 'note' }, t('أبقِ الصفحة مفتوحة حتى تسمع التنبيه.')));
  draw();
}
