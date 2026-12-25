/** يبقي الحبر ويجعل الورقة شفافة. الورقة تُقاس من متوسط ما حول كل منطقة، فيتحمل الظل */
export function extractInk(data, w, h, { strength = 50, color = null } = {}) {
  const cell = Math.max(8, Math.round(Math.max(w, h) / 24));
  const cw = Math.ceil(w / cell);
  const ch = Math.ceil(h / cell);
  const lum = new Float32Array(w * h);
  for (let i = 0; i < lum.length; i++) lum[i] = 0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2];
  const paper = new Float32Array(cw * ch);
  for (let cy = 0; cy < ch; cy++) for (let cx = 0; cx < cw; cx++) {
    const v = [];
    for (let y = cy * cell; y < Math.min(h, (cy + 1) * cell); y += 2) for (let x = cx * cell; x < Math.min(w, (cx + 1) * cell); x += 2) v.push(lum[y * w + x]);
    v.sort((a, b) => a - b);
    paper[cy * cw + cx] = v[Math.floor(v.length * 0.8)];
  }
  const at = (cx, cy) => paper[Math.min(ch - 1, Math.max(0, cy)) * cw + Math.min(cw - 1, Math.max(0, cx))];
  const low = 70 - strength * 0.6; // فرق الإضاءة الذي يبدأ عنده الحبر
  const box = { x0: w, y0: h, x1: -1, y1: -1 };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const fx = x / cell - 0.5;
    const fy = y / cell - 0.5;
    const [ix, iy] = [Math.floor(fx), Math.floor(fy)];
    const [tx, ty] = [fx - ix, fy - iy];
    const p = (at(ix, iy) * (1 - tx) + at(ix + 1, iy) * tx) * (1 - ty) + (at(ix, iy + 1) * (1 - tx) + at(ix + 1, iy + 1) * tx) * ty;
    const i = (y * w + x) * 4;
    const a = Math.min(1, Math.max(0, (p - lum[y * w + x] - low) / 45)) * (data[i + 3] / 255);
    data[i + 3] = Math.round(a * 255);
    if (color) [data[i], data[i + 1], data[i + 2]] = color;
    if (a > 0.35) { box.x0 = Math.min(box.x0, x); box.y0 = Math.min(box.y0, y); box.x1 = Math.max(box.x1, x); box.y1 = Math.max(box.y1, y); }
  }
  return box.x1 < 0 ? null : box;
}
