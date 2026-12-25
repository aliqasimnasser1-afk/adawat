const LIMIT = 16e6;
const split = (s, by) => (by === 'line' ? s.match(/[^\n]*\n|[^\n]+$/g) : s.match(/\s+|[^\s]+/g)) || [];

/** أطول تتابع مشترك. يرجع مقاطع { type: same | add | del, text } أو null إذا كان النص أكبر من الحد */
export function diff(a, b, by = 'word') {
  const x = split(a, by);
  const y = split(b, by);
  let start = 0;
  while (start < x.length && start < y.length && x[start] === y[start]) start++;
  let endX = x.length;
  let endY = y.length;
  while (endX > start && endY > start && x[endX - 1] === y[endY - 1]) { endX--; endY--; }
  const n = endX - start;
  const m = endY - start;
  if (n * m > LIMIT) return null;

  const w = m + 1;
  const len = new Uint32Array((n + 1) * w);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      len[i * w + j] = x[start + i] === y[start + j] ? len[(i + 1) * w + j + 1] + 1 : Math.max(len[(i + 1) * w + j], len[i * w + j + 1]);
    }
  }
  const parts = [];
  const push = (type, text) => {
    const last = parts[parts.length - 1];
    if (last && last.type === type) last.text += text; else if (text) parts.push({ type, text });
  };
  push('same', x.slice(0, start).join(''));
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[start + i] === y[start + j]) { push('same', x[start + i]); i++; j++; }
    else if (j >= m || (i < n && len[(i + 1) * w + j] >= len[i * w + j + 1])) push('del', x[start + i++]);
    else push('add', y[start + j++]);
  }
  push('same', x.slice(endX).join(''));
  return parts;
}
