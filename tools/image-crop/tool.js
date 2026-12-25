import { h, dropzone, fields, actionButton, download, message } from '../../js/ui.js';
import { loadImage, render, FORMATS, IMAGE_ACCEPT } from '../../js/image.js';
import { rename } from '../../js/names.js';
import { RATIOS, parseRatio, centered, moveBox, resizeBox, toPixels } from './logic.js';
import { t } from '../../js/i18n.js';

const CORNERS = { nw: t('أعلى اليسار'), ne: t('أعلى اليمين'), sw: t('أسفل اليسار'), se: t('أسفل اليمين') };

export default function mount(root) {
  let bitmap = null;
  let file = null;
  let box = null;
  const canvas = h('canvas', { 'aria-label': t('الصورة') });
  const frame = h('div', { class: 'crop-box', tabindex: '0', role: 'group', 'aria-label': t('إطار القص. حرّكه بالأسهم.') },
    Object.entries(CORNERS).map(([k, l]) => h('button', { type: 'button', class: `corner ${k}`, 'data-corner': k, 'aria-label': t`زاوية ${l}. غيّر المقاس بالأسهم.` })));
  const stage = h('div', { class: 'crop-stage', dir: 'ltr' }, canvas, frame);
  const size = h('p', { class: 'message idle', 'aria-live': 'polite' });
  const problem = h('div');
  const ratio = () => parseRatio(form.read().ratio);

  const draw = () => {
    Object.assign(frame.style, { left: `${(box.x / bitmap.width) * 100}%`, top: `${(box.y / bitmap.height) * 100}%`, width: `${(box.w / bitmap.width) * 100}%`, height: `${(box.h / bitmap.height) * 100}%` });
    const p = toPixels(box, bitmap.width, bitmap.height);
    size.textContent = t`المقاس بعد القص: ${p.w} × ${p.h} بكسل`;
  };
  const form = fields([{ id: 'ratio', type: 'choice', label: t('النسبة'), options: RATIOS }], () => { box = centered(bitmap.width, bitmap.height, ratio()); draw(); });

  frame.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const corner = e.target.dataset.corner;
    const rect = canvas.getBoundingClientRect();
    const scale = bitmap.width / rect.width;
    const start = { x: e.clientX, y: e.clientY, box };
    (corner ? e.target : frame).focus({ preventScroll: true });
    frame.setPointerCapture(e.pointerId);
    const onMove = (m) => {
      box = corner
        ? resizeBox(start.box, corner, (m.clientX - rect.left) * scale, (m.clientY - rect.top) * scale, bitmap.width, bitmap.height, ratio())
        : moveBox(start.box, (m.clientX - start.x) * scale, (m.clientY - start.y) * scale, bitmap.width, bitmap.height);
      draw();
    };
    const end = () => { frame.removeEventListener('pointermove', onMove); frame.removeEventListener('pointerup', end); frame.removeEventListener('pointercancel', end); };
    frame.addEventListener('pointermove', onMove);
    frame.addEventListener('pointerup', end);
    frame.addEventListener('pointercancel', end);
  });
  frame.addEventListener('keydown', (e) => {
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!dir) return;
    e.preventDefault();
    const step = Math.max(1, Math.round(Math.max(bitmap.width, bitmap.height) / (e.shiftKey ? 20 : 100)));
    const corner = e.target.dataset.corner;
    if (corner) {
      const x = corner.includes('w') ? box.x : box.x + box.w;
      const y = corner.includes('n') ? box.y : box.y + box.h;
      let nx = x + dir[0] * step;
      let ny = y + dir[1] * step;
      const r = ratio();
      if (r) { // مع نسبة ثابتة نحرك الزاوية على قطر الإطار
        const grow = dir[0] ? dir[0] * (corner.includes('w') ? -1 : 1) : dir[1] * (corner.includes('n') ? -1 : 1);
        nx = x + (corner.includes('w') ? -1 : 1) * grow * step;
        ny = y + (corner.includes('n') ? -1 : 1) * grow * (step / r);
      }
      box = resizeBox(box, corner, nx, ny, bitmap.width, bitmap.height, r);
    } else box = moveBox(box, dir[0] * step, dir[1] * step, bitmap.width, bitmap.height);
    draw();
  });

  const { btn, status } = actionButton(t('قص وتنزيل'), t('جارٍ القص...'), async () => {
    const crop = toPixels(box, bitmap.width, bitmap.height);
    const type = FORMATS[file.type] ? file.type : 'image/png';
    download(await render(bitmap, { width: crop.w, height: crop.h, crop, type, quality: 0.95 }), rename(file.name, t('مقصوصة'), FORMATS[type]));
    return t('نُزّلت الصورة المقصوصة.');
  }, 'crop');
  const editor = h('div', { class: 'work-inner', hidden: true }, form.root, stage, size, h('div', { class: 'actions' }, btn), status);

  root.append(h('style', {}, `
    .crop-stage { position: relative; width: fit-content; max-width: 100%; margin: 0 auto; overflow: hidden; touch-action: none; }
    .crop-stage canvas { display: block; max-width: 100%; max-height: 62vh; }
    .crop-box { position: absolute; border: 2px solid #ffd02e; box-shadow: 0 0 0 4000px rgb(16 27 61 / .62); cursor: move; touch-action: none; }
    .corner { position: absolute; width: 44px; height: 44px; padding: 0; border: 0; background: radial-gradient(circle, #101b3d 0 3px, #ffd02e 3.5px 10px, transparent 10.5px); touch-action: none; }
    .corner.nw { left: -4px; top: -4px; cursor: nwse-resize; background-position: -12px -12px; }
    .corner.ne { right: -4px; top: -4px; cursor: nesw-resize; background-position: 12px -12px; }
    .corner.sw { left: -4px; bottom: -4px; cursor: nesw-resize; background-position: -12px 12px; }
    .corner.se { right: -4px; bottom: -4px; cursor: nwse-resize; background-position: 12px 12px; }
    .corner { background-repeat: no-repeat; }`),
  dropzone({
    accept: IMAGE_ACCEPT, label: t('اختر صورة'), onFiles: async ([f]) => {
      problem.replaceChildren();
      try {
        const next = await loadImage(f);
        bitmap?.close();
        bitmap = next;
        file = f;
      } catch (e) {
        return problem.replaceChildren(message(e.userMessage, 'error'));
      }
      const k = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.round(bitmap.width * k);
      canvas.height = Math.round(bitmap.height * k);
      canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      editor.hidden = false;
      status.textContent = '';
      box = centered(bitmap.width, bitmap.height, ratio());
      draw();
    },
  }), problem, editor);
}
