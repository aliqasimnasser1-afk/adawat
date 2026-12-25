// واجهة مشتركة لأدوات الصورة الواحدة مع معاينة مباشرة
import { h, dropzone, fields, actionButton, download, message } from './ui.js';
import { loadImage, FORMATS, IMAGE_ACCEPT } from './image.js';
import { saveCanvas, newCanvas } from './canvas.js';
import { rename } from './names.js';
import { t } from './i18n.js';

const PREVIEW = 1100;

/** draw(source, options) ترجع canvas. source فيها width وheight، والمعاينة نسخة مصغرة، فالمقاسات تُحسب كنسبة */
export function liveImage(root, { specs, draw, suffix, png = false, action = t('تنزيل الصورة') }) {
  let bitmap = null;
  let small = null;
  let file = null;
  let timer;
  const view = h('div', { class: 'live' });
  const problem = h('div');
  const form = fields(specs, () => { status.textContent = ''; clearTimeout(timer); timer = setTimeout(preview, 40); });
  const preview = () => {
    if (!small) return;
    try {
      const c = draw(small, form.read());
      c.setAttribute('role', 'img');
      c.setAttribute('aria-label', t('معاينة النتيجة'));
      view.replaceChildren(c);
    } catch (e) {
      if (!e.userMessage) throw e;
      view.replaceChildren(message(e.userMessage, 'error'));
    }
  };
  const { btn, status } = actionButton(action, t('جارٍ الحفظ...'), async () => {
    const type = png || !FORMATS[file.type] ? 'image/png' : file.type;
    const canvas = draw(bitmap, form.read());
    download(await saveCanvas(canvas, type), rename(file.name, suffix, FORMATS[type]));
    return t`نُزّلت الصورة بمقاس ${canvas.width} × ${canvas.height}.`;
  });
  const editor = h('div', { class: 'work-inner', hidden: true }, form.root, view, h('div', { class: 'actions' }, btn), status);
  root.append(h('style', {}, `.live { display: grid; place-items: center; } .live canvas { max-width: 100%; max-height: 60vh; border-radius: 4px;
    background: repeating-conic-gradient(#d5dbee 0 25%, #fff 0 50%) 0 0 / 20px 20px; }`),
  dropzone({
    accept: IMAGE_ACCEPT, label: t('اختر صورة'), onFiles: async ([f]) => {
      problem.replaceChildren();
      try {
        const next = await loadImage(f);
        bitmap?.close();
        bitmap = next;
      } catch (e) {
        return problem.replaceChildren(message(e.userMessage, 'error'));
      }
      file = f;
      const k = Math.min(1, PREVIEW / Math.max(bitmap.width, bitmap.height));
      small = newCanvas(Math.max(1, bitmap.width * k), Math.max(1, bitmap.height * k));
      small.getContext('2d').drawImage(bitmap, 0, 0, small.width, small.height);
      editor.hidden = false;
      status.textContent = '';
      preview();
    },
  }), problem, editor);
}
