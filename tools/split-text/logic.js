const size = (s) => [...s].length;

function pack(text, max) {
  const parts = [];
  let cur = '';
  for (const token of text.trim().split(/(\s+)/)) {
    if (size(cur + token) <= max) { cur += token; continue; }
    if (cur.trim()) parts.push(cur.trim());
    cur = token.trim();
    while (size(cur) > max) { // كلمة أطول من الحد
      parts.push([...cur].slice(0, max).join(''));
      cur = [...cur].slice(max).join('');
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

/** يقسم النص بدون قطع الكلمات. الترقيم محسوب ضمن الحد */
export function splitText(text, max, numbered = true) {
  if (size(text.trim()) <= max) return text.trim() ? [text.trim()] : [];
  if (!numbered) return pack(text, max);
  for (let digits = 1; ; digits++) {
    const parts = pack(text, max - (digits * 2 + 4)); // مسافة ثم (1/9)
    if (String(parts.length).length <= digits) return parts.map((p, i) => `${p} (${i + 1}/${parts.length})`);
  }
}
