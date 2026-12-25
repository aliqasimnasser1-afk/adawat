const arabic = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

export function numberLines(text, { start = 1, style = '. ', digits = 'latin', skipBlank = true } = {}) {
  let n = start;
  return text.split('\n').map((l) => {
    if (skipBlank && !l.trim()) return l;
    const label = digits === 'arabic' ? arabic(n) : n;
    n++;
    return `${label}${style}${l}`;
  }).join('\n');
}
