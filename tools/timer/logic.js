export function mmss(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const p = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}` : `${p(Math.floor(s / 60))}:${p(s % 60)}`;
}
/** يقبل أرقام الساعات والدقائق والثواني، والفارغ صفر */
export function toMs({ h, m, s }) {
  const parts = [h ?? 0, m ?? 0, s ?? 0];
  if (parts.some((n) => Number.isNaN(n) || n < 0)) return NaN;
  return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000;
}
