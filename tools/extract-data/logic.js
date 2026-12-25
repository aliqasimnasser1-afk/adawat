const latinDigits = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const trimEnd = (s) => s.replace(/[.,،؛;:!?؟)\]}"'»]+$/, '');

export const KINDS = {
  links: (t) => (t.match(/\b(?:https?:\/\/|www\.)[^\s<>"«»]+/gi) || []).map(trimEnd),
  emails: (t) => t.match(/[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/gi) || [],
  phones: (t) => (latinDigits(t).match(/(?<![\d.])(?:\+|00)?\d(?:[ -]?\d){8,13}(?![\d])/g) || []).map((p) => p.replace(/[ -]/g, '')),
  numbers: (t) => latinDigits(t).replace(/٫/g, '.').replace(/٬/g, ',').match(/\d+(?:,\d{3})*(?:\.\d+)?/g) || [],
  hashtags: (t) => t.match(/#[\p{L}\p{N}_]+/gu) || [],
  mentions: (t) => (t.match(/(?<![\p{L}\p{N}.])@[a-z0-9_.]+/giu) || []).map(trimEnd),
};

export function extract(text, kind, unique = true) {
  const all = KINDS[kind](text);
  return unique ? [...new Set(all)] : all;
}
