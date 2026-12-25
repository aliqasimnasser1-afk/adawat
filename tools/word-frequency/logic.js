/** يرجع الكلمات مرتبة من الأكثر تكرارًا */
export function wordFrequency(text, { min = 1, minLength = 1 } = {}) {
  const clean = text.replace(/[\u064B-\u065F\u0670\u0640]/g, '').toLowerCase();
  const all = clean.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || [];
  const counts = new Map();
  for (const w of all) if ([...w].length >= minLength) counts.set(w, (counts.get(w) || 0) + 1);
  const list = [...counts].filter(([, n]) => n >= min).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ar'));
  return { list, total: all.length, unique: counts.size };
}
