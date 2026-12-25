export const wrapLines = (text, { before = '', after = '', skipBlank = true } = {}) => text.split('\n').map((l) => (skipBlank && !l.trim() ? l : before + l + after)).join('\n');
