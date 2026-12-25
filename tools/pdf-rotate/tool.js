import { singlePdf } from '../../js/pdf-single.js';
import { openPdf, pdfLib } from '../../js/pdf.js';
import { parseRanges } from '../../js/ranges.js';
import { rename } from '../../js/names.js';
import { userError } from '../../js/ui.js';
import { rotatePages } from './logic.js';

export default (root) => singlePdf(root, {
  action: 'تدوير وتنزيل',
  busy: 'جارٍ التدوير...',
  specs: [
    { id: 'angle', type: 'choice', label: 'الاتجاه', options: [['90', 'يمينًا 90°'], ['-90', 'يسارًا 90°'], ['180', 'نصف دورة 180°']] },
    { id: 'which', type: 'choice', label: 'الصفحات', options: [['all', 'كل الصفحات'], ['some', 'صفحات محددة']] },
    { id: 'pages', type: 'text', label: 'أرقام الصفحات', placeholder: '1-3, 5', ltr: true, wide: true, when: (v) => v.which === 'some' },
  ],
  run: async (doc, { angle, which, pages }, file) => {
    const r = parseRanges(which === 'all' ? '1-' : pages, doc.getPageCount());
    if (r.error) throw userError(r.error);
    const { degrees } = await pdfLib();
    const copy = await openPdf(file); // نسخة جديدة كل مرة حتى لا تتراكم الدورات
    rotatePages(degrees, copy, r.pages, Number(angle));
    return { bytes: await copy.save(), name: rename(file.name, 'مدوّر', 'pdf'), text: 'نُزّل الملف بعد التدوير.' };
  },
});
