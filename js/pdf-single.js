// واجهة مشتركة للأدوات التي تعمل على ملف PDF واحد
import { h, dropzone, fields, actionButton, download, message } from './ui.js';
import { openPdf, PDF_ACCEPT, PAGE } from './pdf.js';
import { fileSize, plural } from './format.js';
import { t } from './i18n.js';

/** run(doc, options, file) ترجع { bytes, name, text } */
export function singlePdf(root, { specs, action, busy, run }) {
  let doc = null;
  let file = null;
  const info = h('div', { 'aria-live': 'polite' });
  const form = fields(specs, () => { status.textContent = ''; });
  const { btn, status } = actionButton(action, busy, async () => {
    const r = await run(doc, form.read(), file);
    const out = new Blob([r.bytes], { type: 'application/pdf' });
    download(out, r.name);
    return t`${r.text} الحجم ${fileSize(out.size)}.`;
  });
  const controls = h('div', { class: 'work-inner', hidden: true }, form.root, h('div', { class: 'actions' }, btn), status);
  root.append(dropzone({
    accept: PDF_ACCEPT, label: t('اختر ملف PDF'), onFiles: async ([f]) => {
      controls.hidden = true;
      status.textContent = '';
      info.replaceChildren(message(t('جارٍ فتح الملف...')));
      try {
        doc = await openPdf(f);
        file = f;
        info.replaceChildren(h('p', {}, h('bdi', {}, f.name), t`: ${plural(doc.getPageCount(), PAGE)}، ${fileSize(f.size)}`));
        controls.hidden = false;
      } catch (e) {
        info.replaceChildren(message(e.userMessage || t('تعذّر فتح الملف.'), 'error'));
      }
    },
  }), info, controls);
}
