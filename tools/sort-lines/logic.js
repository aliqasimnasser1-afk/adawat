const collator = new Intl.Collator(['ar', 'en'], { numeric: true, sensitivity: 'base' });

export function sortLines(text, { order = 'asc', unique = false, trim = true, blank = true } = {}) {
  let lines = text.replace(/\r\n?/g, '\n').split('\n');
  if (trim) lines = lines.map((l) => l.trim());
  if (blank) lines = lines.filter((l) => l.trim());
  const before = lines.length;
  if (unique) lines = [...new Set(lines)];
  const removed = before - lines.length;
  if (order === 'asc') lines.sort(collator.compare);
  if (order === 'desc') lines.sort((a, b) => collator.compare(b, a));
  if (order === 'length') lines.sort((a, b) => [...a].length - [...b].length);
  if (order === 'reverse') lines.reverse();
  return { text: lines.join('\n'), count: lines.length, removed };
}
