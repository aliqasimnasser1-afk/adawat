import { t } from '../../js/i18n.js';
export const SETS = { upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lower: 'abcdefghijklmnopqrstuvwxyz', digits: '0123456789', symbols: '!@#$%^&*()-_=+[]{};:,.?/' };
const AMBIGUOUS = /[O0Il1|]/g;

/** رقم عشوائي من 0 إلى max-1 بدون انحياز */
export function randomInt(max) {
  const limit = Math.floor(2 ** 32 / max) * max;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return buf[0] % max;
}
const pick = (s) => s[randomInt(s.length)];

export function pools(o) {
  return Object.keys(SETS).filter((k) => o[k]).map((k) => (o.clear ? SETS[k].replace(AMBIGUOUS, '') : SETS[k]));
}

/** يضمن وجود رمز واحد على الأقل من كل نوع مختار ثم يخلط الترتيب */
export function generate(length, o) {
  const sets = pools(o);
  if (!sets.length) return '';
  const all = sets.join('');
  const chars = sets.map(pick);
  while (chars.length < length) chars.push(pick(all));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export function strength(length, o) {
  const bits = length * Math.log2(pools(o).join('').length || 1);
  return { bits: Math.floor(bits), label: bits < 50 ? t('ضعيفة') : bits < 75 ? t('متوسطة') : bits < 100 ? t('قوية') : t('قوية جدًا') };
}
