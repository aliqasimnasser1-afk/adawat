import { t } from '../../js/i18n.js';
/** يحفظ الصفحات المختارة (تبدأ من 1) أو كل ما عداها */
export async function extractPages(PDFDocument, doc, pages, mode = 'keep') {
  const picked = mode === 'keep' ? pages : doc.getPageIndices().map((i) => i + 1).filter((p) => !pages.includes(p));
  if (!picked.length) return { error: t('لن يبقى أي صفحة. اختر صفحات أقل للحذف.') };
  const out = await PDFDocument.create();
  for (const p of await out.copyPages(doc, picked.map((n) => n - 1))) out.addPage(p);
  return { bytes: await out.save(), count: picked.length };
}
