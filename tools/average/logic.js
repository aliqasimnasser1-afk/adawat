import { toNumber } from '../../js/format.js';
import { t } from '../../js/i18n.js';

export function parseList(text) {
  const nums = [];
  for (const word of text.split(/[\s،;]+|,(?!\d{3}(?!\d))/).filter(Boolean)) {
    const n = toNumber(word);
    if (Number.isNaN(n)) return { error: t`«${word}» ليس رقمًا.` };
    nums.push(n);
  }
  return { nums };
}

export function stats(nums) {
  const n = nums.length;
  const s = [...nums].sort((a, b) => a - b);
  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const ss = nums.reduce((a, x) => a + (x - mean) ** 2, 0);
  const counts = new Map();
  for (const x of nums) counts.set(x, (counts.get(x) || 0) + 1);
  const top = Math.max(...counts.values());
  return { n, sum, mean, median: n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, mode: top > 1 ? [...counts].filter(([, c]) => c === top).map(([x]) => x) : [], min: s[0], max: s[n - 1], sd: Math.sqrt(ss / n), sample: n > 1 ? Math.sqrt(ss / (n - 1)) : 0 };
}
