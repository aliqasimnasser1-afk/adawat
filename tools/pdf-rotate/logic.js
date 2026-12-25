/** يضيف زاوية الدوران إلى زاوية الصفحة الحالية */
export function rotatePages(degrees, doc, pages, angle) {
  for (const n of new Set(pages)) {
    const page = doc.getPage(n - 1);
    page.setRotation(degrees((((page.getRotation().angle + angle) % 360) + 360) % 360));
  }
}
