const words = (line) => line.replace(/([\p{Ll}\d])(\p{Lu})/gu, '$1 $2').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
const perLine = (text, fn) => text.split('\n').map((l) => fn(words(l))).join('\n');

export const MODES = {
  upper: (t) => t.toUpperCase(),
  lower: (t) => t.toLowerCase(),
  title: (t) => t.toLowerCase().replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()),
  sentence: (t) => t.toLowerCase().replace(/(^|[.!?؟]\s+|\n\s*)(\p{L})/gu, (_, a, b) => a + b.toUpperCase()).replace(/\bi\b/g, 'I'),
  camel: (t) => perLine(t, (w) => w.map((x, i) => (i ? cap(x) : x.toLowerCase())).join('')),
  pascal: (t) => perLine(t, (w) => w.map(cap).join('')),
  snake: (t) => perLine(t, (w) => w.join('_').toLowerCase()),
  kebab: (t) => perLine(t, (w) => w.join('-').toLowerCase()),
};
