import { singlePdf } from '../../js/pdf-single.js';
import { pdfLib } from '../../js/pdf.js';
import { parseRanges } from '../../js/ranges.js';
import { rename } from '../../js/names.js';
import { plural } from '../../js/format.js';
import { userError } from '../../js/ui.js';
import { extractPages } from './logic.js';

export default (root) => singlePdf(root, {
  action: 'إنشاء الملف',
  busy: 'جارٍ الإنشاء...',
  specs: [
    { id: 'mode', type: 'choice', label: 'الصفحات المكتوبة', options: [['keep', 'احفظها'], ['drop', 'احذفها']] },
    { id: 'pages', type: 'text', label: 'أرقام الصفحات', placeholder: '1-3, 5', ltr: true, wide: true, hint: 'مثال: 1-3, 5 أو 8- لكل الصفحات من 8 إلى النهاية.' },
  ],
  run: async (doc, { mode, pages }, file) => {
    const r = parseRanges(pages, doc.getPageCount());
    if (r.error) throw userError(r.error);
    const { PDFDocument } = await pdfLib();
    const out = await extractPages(PDFDocument, doc, r.pages, mode);
    if (out.error) throw userError(out.error);
    return { bytes: out.bytes, name: rename(file.name, 'صفحات', 'pdf'), text: `نُزّل ملف من ${plural(out.count, ['صفحة', 'صفحتين', 'صفحات', 'صفحة'])}.` };
  },
});
