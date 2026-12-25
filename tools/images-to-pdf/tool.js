import { h, dropzone, fileList, fields, actionButton, download } from '../../js/ui.js';
import { loadImage, render, IMAGE_ACCEPT } from '../../js/image.js';
import { pdfLib, PAGE } from '../../js/pdf.js';
import { fileSize, plural } from '../../js/format.js';
import { layout } from './logic.js';
import { t } from '../../js/i18n.js';

const MAX_SIDE = 3000;

export default function mount(root) {
  const list = fileList((items) => { controls.hidden = !items.length; status.textContent = ''; });
  const form = fields([
    { id: 'size', type: 'choice', label: t('مقاس الصفحة'), options: [['a4', 'A4'], ['letter', 'Letter'], ['fit', t('نفس مقاس الصورة')]] },
    { id: 'margin', type: 'select', label: t('الهامش'), value: 24, options: [[0, t('بدون')], [24, t('صغير')], [48, t('كبير')]] },
  ], () => {});
  const { btn, status } = actionButton(t('إنشاء PDF'), t('جارٍ الإنشاء...'), async () => {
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
    download(out, t('صور.pdf'));
    return t`نُزّل الملف: ${plural(list.items.length, PAGE)}، ${fileSize(out.size)}.`;
  }, 'file-text');
  const controls = h('div', { class: 'work-inner', hidden: true }, list.root, form.root, h('div', { class: 'actions' }, btn), status);
  root.append(dropzone({ accept: IMAGE_ACCEPT, multiple: true, label: t('اختر الصور'), onFiles: (files) => list.add(files.map((file) => ({ file }))) }), controls);
}
