import { t } from '../../js/i18n.js';
const escape = (s) => s.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&');

/** يرجع { text, count } أو { error } */
export function findReplace(text, { find, replace = '', regex = false, matchCase = false, whole = false }) {
  if (!find) return { text, count: 0 };
  let source = regex ? find : escape(find);
  if (whole) source = `(?<![\\p{L}\\p{N}_])(?:${source})(?![\\p{L}\\p{N}_])`;
  let re;
  try {
    re = new RegExp(source, `gu${matchCase ? '' : 'i'}${regex ? 'm' : ''}`);
  } catch {
    return { error: t('صيغة التعبير النمطي غير صحيحة. راجع الأقواس والرموز.') };
  }
  const count = [...text.matchAll(re)].length;
  const to = regex ? replace.replace(/\\n/g, '\n').replace(/\\t/g, '\t') : () => replace;
  return { text: text.replace(re, to), count };
}
