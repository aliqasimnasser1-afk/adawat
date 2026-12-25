export const SEPARATORS = { comma: ', ', arabic: '، ', semicolon: '; ', pipe: ' | ', space: ' ', tab: '\t' };

export function joinLines(text, { sep = ', ', quote = '' } = {}) {
  return text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => quote + l + quote).join(sep);
}
export function splitLine(text, { sep = ', ' } = {}) {
  const mark = sep.trim() || sep;
  return text.split(mark).map((l) => l.trim()).filter(Boolean).join('\n');
}
