import { toNumber } from '../../js/format.js';

export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export function reduce([n, d]) {
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return [(s * n) / g || 0, (s * d) / g];
}
/** يقبل 3/4 و 1 1/2 و 2 و 0.25 */
export function parseFraction(text) {
  const t = text.trim();
  let m = /^(-?)(?:([\d٠-٩]+)\s+)?([\d٠-٩]+)\s*[/⁄]\s*([\d٠-٩]+)$/.exec(t);
  if (m) {
    const [w, n, d] = [toNumber(m[2]) ?? 0, toNumber(m[3]), toNumber(m[4])];
    return d ? reduce([(m[1] ? -1 : 1) * (w * d + n), d]) : null;
  }
  const x = toNumber(t);
  if (x == null || Number.isNaN(x)) return null;
  const places = (String(x).split('.')[1] || '').length;
  return places > 9 || /e/.test(String(x)) ? null : reduce([Math.round(x * 10 ** places), 10 ** places]);
}
export function calc([a, b], op, [c, d]) {
  if (op === '+') return reduce([a * d + c * b, b * d]);
  if (op === '-') return reduce([a * d - c * b, b * d]);
  if (op === '*') return reduce([a * c, b * d]);
  return c === 0 ? null : reduce([a * d, b * c]);
}
export const show = ([n, d]) => (d === 1 ? `${n}` : `${n}/${d}`);
export function mixed([n, d]) {
  const w = Math.trunc(n / d);
  const r = Math.abs(n % d);
  return !w || !r ? show([n, d]) : `${w} ${r}/${d}`;
}
