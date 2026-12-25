// واجهة مشتركة للأدوات التي تعالج عدة صور دفعة واحدة
import { h, dropzone, fileList, fields, actionButton, download } from './ui.js';
import { loadImage, IMAGE_ACCEPT } from './image.js';
import { uniqueNames } from './names.js';
import { fileSize, plural } from './format.js';

const IMAGE = ['صورة', 'صورتان', 'صور', 'صورة'];

/** process(bitmap, file, options) ترجع { blob, name, info } */
export function imageBatch(root, { specs, process, action, busy }) {
  const results = h('ul', { class: 'files', 'aria-label': 'الصور الجاهزة' });
  let urls = [];
  const clearResults = () => {
    results.replaceChildren();
    urls.forEach((u) => URL.revokeObjectURL(u));
    urls = [];
  };
  const list = fileList((items) => { controls.hidden = !items.length; clearResults(); });
  const form = fields(specs, clearResults);
  const { btn, status } = actionButton(action, busy, async () => {
    clearResults();
    const o = form.read();
    const done = [];
    const failed = [];
    for (const { file } of list.items) {
      try {
        const bitmap = await loadImage(file);
        try { done.push({ file, ...(await process(bitmap, file, o)) }); } finally { bitmap.close(); }
      } catch (e) {
        if (!e.userMessage) throw e;
        failed.push(e.userMessage);
      }
    }
    const names = uniqueNames(done.map((d) => d.name));
    results.replaceChildren(...done.map((d, i) => {
      const url = URL.createObjectURL(d.blob);
      urls.push(url);
      return h('li', {}, h('img', { src: url, alt: '' }),
        h('div', { class: 'file-name' }, h('bdi', {}, names[i]), h('small', {}, d.info || fileSize(d.blob.size))),
        h('button', { type: 'button', class: 'btn ghost', onclick: () => download(d.blob, names[i]) }, 'تنزيل'));
    }));
    if (done.length > 1) {
      results.append(h('li', {}, h('button', { type: 'button', class: 'btn', onclick: async () => {
        for (let i = 0; i < done.length; i++) { download(done[i].blob, names[i]); await new Promise((r) => setTimeout(r, 250)); }
      } }, 'تنزيل الكل')));
    }
    if (failed.length) throw Object.assign(new Error(), { userMessage: failed.join(' ') });
    return `جاهز: ${plural(done.length, IMAGE)}.`;
  });
  const controls = h('div', { class: 'work-inner', hidden: true }, list.root, form.root, h('div', { class: 'actions' }, btn), status, results);
  root.append(dropzone({ accept: IMAGE_ACCEPT, multiple: true, label: 'اختر الصور', onFiles: (files) => list.add(files.map((file) => ({ file }))) }), controls);
}
