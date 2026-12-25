import { singlePdf } from '../../js/pdf-single.js';
import { pdfLib } from '../../js/pdf.js';
import { parseRanges } from '../../js/ranges.js';
import { rename } from '../../js/names.js';
import { plural } from '../../js/format.js';
import { userError } from '../../js/ui.js';
import { extractPages } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => singlePdf(root, {
  action: t('إنشاء الملف'),
  busy: t('جارٍ الإنشاء...'),
  specs: [
    { id: 'mode', type: 'choice', label: t('الصفحات المكتوبة'), options: [['keep', t('احفظها')], ['drop', t('احذفها')]] },
    { id: 'pages', type: 'text', label: t('أرقام الصفحات'), placeholder: '1-3, 5', ltr: true, wide: true, hint: t('مثال: 1-3, 5 أو 8- لكل الصفحات من 8 إلى النهاية.') },
  ],
  run: async (doc, { mode, pages }, file) => {
    const r = parseRanges(pages, doc.getPageCount());
    if (r.error) throw userError(r.error);
    const { PDFDocument } = await pdfLib();
    const out = await extractPages(PDFDocument, doc, r.pages, mode);
    if (out.error) throw userError(out.error);
    return { bytes: out.bytes, name: rename(file.name, t('صفحات'), 'pdf'), text: t`نُزّل ملف من ${plural(out.count, [t('صفحة'), t('صفحتين'), t('صفحات'), t('صفحة')])}.` };
  },
});
