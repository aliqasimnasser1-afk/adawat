import { normalize } from '../../js/format.js';

/** words كلمات مفصولة بفاصلة. match: any أو all */
export function filterLines(text, { words = '', keep = true, match = 'any' } = {}) {
  const list = words.split(/[,،]/).map(normalize).filter(Boolean);
  const lines = text.split('\n');
  if (!list.length) return { lines, removed: 0 };
  const out = lines.filter((l) => {
    const n = normalize(l);
    return (match === 'all' ? list.every((w) => n.includes(w)) : list.some((w) => n.includes(w))) === keep;
  });
  return { lines: out, removed: lines.length - out.length };
}
