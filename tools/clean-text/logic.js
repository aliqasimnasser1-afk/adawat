export function cleanText(text, o = {}) {
  let s = text.replace(/\r\n?/g, '\n');
  if (o.hidden) s = s.replace(/[\u00AD\u200B\u200E\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/g, '').replace(/[\u00A0\u2000-\u200A\u202F\u3000]/g, ' ');
  if (o.links) s = s.replace(/(?:https?:\/\/|www\.)\S+/gi, '');
  if (o.emoji) s = s.replace(/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\u{1F3FB}-\u{1F3FF}\uFE0F\u20E3]*(?:\u200D\p{Extended_Pictographic}[\u{1F3FB}-\u{1F3FF}\uFE0F]*)*/gu, '');
  if (o.punctuation) {
    s = s.replace(/(\p{Script=Arabic}\s*),/gu, '$1،').replace(/(\p{Script=Arabic}\s*);/gu, '$1؛').replace(/(\p{Script=Arabic}\s*)\?/gu, '$1؟');
    s = s.replace(/[ \t]+([،؛؟!.,:])/g, '$1').replace(/([،؛؟])(?=[\p{L}\p{N}])/gu, '$1 ');
  }
  if (o.spaces) s = s.replace(/[ \t]+/g, ' ').replace(/^ | $/gm, '');
  if (o.blank) s = s.replace(/\n\s*\n+/g, '\n').trim();
  if (o.join) s = s.replace(/\s*\n\s*/g, ' ').trim();
  return s;
}
