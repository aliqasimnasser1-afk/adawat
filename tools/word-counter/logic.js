const WORD = /[\p{L}\p{M}\p{N}]+(?:['’_.\-][\p{L}\p{M}\p{N}]+)*/gu;

export function countText(text) {
  const words = text.match(WORD) || [];
  const chars = [...text.replace(/\r?\n/g, '')];
  return {
    words: words.length,
    chars: chars.length,
    charsNoSpaces: chars.filter((c) => !/\s/u.test(c)).length,
    sentences: text.split(/[.!?؟…\n]+/u).filter((s) => /[\p{L}\p{N}]/u.test(s)).length,
    paragraphs: text.split(/\n\s*\n/).filter((s) => s.trim()).length,
    seconds: Math.round((words.length / 200) * 60),
  };
}
