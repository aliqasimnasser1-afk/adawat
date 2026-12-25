import { h, dropzone, fileList, fields, actionButton, download } from '../../js/ui.js';
import { loadImage, render, IMAGE_ACCEPT } from '../../js/image.js';
import { pdfLib, PAGE } from '../../js/pdf.js';
import { fileSize, plural } from '../../js/format.js';
import { layout } from './logic.js';

const MAX_SIDE = 3000;

export default function mount(root) {
  const list = fileList((items) => { controls.hidden = !items.length; status.textContent = ''; });
  const form = fields([
    { id: 'size', type: 'choice', label: 'مقاس الصفحة', options: [['a4', 'A4'], ['letter', 'Letter'], ['fit', 'نفس مقاس الصورة']] },
    { id: 'margin', type: 'select', label: 'الهامش', value: 24, options: [[0, 'بدون'], [24, 'صغير'], [48, 'كبير']] },
  ], () => {});
  const { btn, status } = actionButton('إنشاء PDF', 'جارٍ الإنشاء...', async () => {
    const { size, margin } = form.read();
    const { PDFDocument } = await pdfLib();
    const doc = await PDFDocument.create();
    for (const { file } of list.items) {
      const bmp = await loadImage(file);
      const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
      const png = file.type === 'image/png' && file.size < 3e6;
      const blob = await render(bmp, { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k), type: png ? 'image/png' : 'image/jpeg', quality: 0.9 });
      const l = layout(bmp.width, bmp.height, size, Number(margin));
      bmp.close();
      const bytes = await blob.arrayBuffer();
      const image = png ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
      doc.addPage(l.page).drawImage(image, l);
    }
    const out = new Blob([await doc.save()], { type: 'application/pdf' });
    download(out, 'صور.pdf');
    return `نُزّل الملف: ${plural(list.items.length, PAGE)}، ${fileSize(out.size)}.`;
  });
  const controls = h('div', { class: 'work-inner', hidden: true }, list.root, form.root, h('div', { class: 'actions' }, btn), status);
  root.append(dropzone({ accept: IMAGE_ACCEPT, multiple: true, label: 'اختر الصور', onFiles: (files) => list.add(files.map((file) => ({ file }))) }), controls);
}
