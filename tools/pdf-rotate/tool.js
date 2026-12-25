import { singlePdf } from '../../js/pdf-single.js';
import { openPdf, pdfLib } from '../../js/pdf.js';
import { parseRanges } from '../../js/ranges.js';
import { rename } from '../../js/names.js';
import { userError } from '../../js/ui.js';
import { rotatePages } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => singlePdf(root, {
  action: t('تدوير وتنزيل'),
  busy: t('جارٍ التدوير...'),
  specs: [
    { id: 'angle', type: 'choice', label: t('الاتجاه'), options: [['90', t('يمينًا 90°')], ['-90', t('يسارًا 90°')], ['180', t('نصف دورة 180°')]] },
    { id: 'which', type: 'choice', label: t('الصفحات'), options: [['all', t('كل الصفحات')], ['some', t('صفحات محددة')]] },
    { id: 'pages', type: 'text', label: t('أرقام الصفحات'), placeholder: '1-3, 5', ltr: true, wide: true, when: (v) => v.which === 'some' },
  ],
  run: async (doc, { angle, which, pages }, file) => {
    const r = parseRanges(which === 'all' ? '1-' : pages, doc.getPageCount());
    if (r.error) throw userError(r.error);
    const { degrees } = await pdfLib();
    const copy = await openPdf(file); // نسخة جديدة كل مرة حتى لا تتراكم الدورات
    rotatePages(degrees, copy, r.pages, Number(angle));
    return { bytes: await copy.save(), name: rename(file.name, t('مدوّر'), 'pdf'), text: t('نُزّل الملف بعد التدوير.') };
  },
});
