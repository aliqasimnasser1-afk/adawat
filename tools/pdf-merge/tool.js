import { h, dropzone, fileList, actionButton, download, userError } from '../../js/ui.js';
import { openPdf, pdfLib, PDF_ACCEPT, PAGE } from '../../js/pdf.js';
import { fileSize, plural } from '../../js/format.js';
import { mergeDocs } from './logic.js';

export default function mount(root) {
  const list = fileList((items) => { controls.hidden = !items.length; status.textContent = ''; });
  const { btn, status } = actionButton('دمج الملفات', 'جارٍ الدمج...', async () => {
    if (list.items.length < 2) throw userError('أضف ملفين على الأقل للدمج.');
    const docs = [];
    for (const { file } of list.items) docs.push(await openPdf(file));
    const { PDFDocument } = await pdfLib();
    const out = new Blob([await mergeDocs(PDFDocument, docs)], { type: 'application/pdf' });
    download(out, 'مدموج.pdf');
    return `نُزّل الملف: ${plural(docs.reduce((n, d) => n + d.getPageCount(), 0), PAGE)}، ${fileSize(out.size)}.`;
  });
  const controls = h('div', { class: 'work-inner', hidden: true }, list.root, h('div', { class: 'actions' }, btn), status);
  root.append(dropzone({ accept: PDF_ACCEPT, multiple: true, label: 'اختر ملفات PDF', onFiles: (files) => list.add(files.map((file) => ({ file }))) }), controls);
}
