/** يدمج مستندات pdf-lib بالترتيب ويرجع بايتات الملف */
export async function mergeDocs(PDFDocument, docs) {
  const out = await PDFDocument.create();
  for (const d of docs) for (const p of await out.copyPages(d, d.getPageIndices())) out.addPage(p);
  return out.save();
}
