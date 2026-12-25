/** يقبل #abc و#aabbcc وrgb(1,2,3) ويرجع [r,g,b] أو null */
export function parseColor(s) {
  const t = s.trim().toLowerCase();
  let m = /^#?([\da-f]{3}|[\da-f]{6})$/.exec(t);
  if (m) {
    const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  }
  m = /^(?:rgb\()?\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})\s*\)?$/.exec(t);
  if (!m) return null;
  const rgb = m.slice(1).map(Number);
  return rgb.every((n) => n <= 255) ? rgb : null;
}
export const toHex = (rgb) => `#${rgb.map((n) => n.toString(16).padStart(2, '0')).join('')}`;

export function toHsl([r, g, b]) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const d = max - min;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [Math.round(h * 60) % 360, Math.round(s * 100), Math.round(l * 100)];
}

const luminance = (rgb) => {
  const [r, g, b] = rgb.map((n) => { const c = n / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** نسبة التباين حسب معيار WCAG من 1 إلى 21 */
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
