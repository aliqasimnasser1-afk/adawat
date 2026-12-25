// تحميل مكتبة pdf-lib عند الحاجة فقط، وفتح الملفات مع رسائل واضحة
import { userError } from './ui.js';
import { t } from './i18n.js';

export const pdfLib = () => import('../vendor/pdf-lib.js');
export const PDF_ACCEPT = 'application/pdf,.pdf';

export async function openPdf(file) {
  const { PDFDocument } = await pdfLib();
  try {
    return await PDFDocument.load(await file.arrayBuffer());
  } catch (e) {
    throw userError(/encrypted/i.test(e.message)
      ? t`الملف ${file.name} محمي بكلمة مرور. أزل الحماية ثم جرّب مرة أخرى.`
      : t`تعذّر فتح ${file.name}. تأكد أنه ملف PDF سليم.`);
  }
}
export const PAGE = [t('صفحة'), t('صفحتان'), t('صفحات'), t('صفحة')];
