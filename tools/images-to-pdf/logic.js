export const SIZES = { a4: [595.28, 841.89], letter: [612, 792] };
const PX_TO_PT = 0.75;

/** يحدد مقاس الصفحة ومكان الصورة فيها بالنقاط */
export function layout(w, h, size, margin) {
  if (size === 'fit') {
    const pw = w * PX_TO_PT;
    const ph = h * PX_TO_PT;
    return { page: [pw + margin * 2, ph + margin * 2], x: margin, y: margin, width: pw, height: ph };
  }
  const [a, b] = SIZES[size];
  const page = w > h ? [b, a] : [a, b];
  const scale = Math.min((page[0] - margin * 2) / w, (page[1] - margin * 2) / h);
  const width = w * scale;
  const height = h * scale;
  return { page, x: (page[0] - width) / 2, y: (page[1] - height) / 2, width, height };
}
