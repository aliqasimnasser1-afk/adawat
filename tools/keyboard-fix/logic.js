// لوحة المفاتيح العربية (101) كما في ويندوز
const EN = 'qwertyuiop[]asdfghjkl;\'zxcvnm,./`';
const AR = 'ضصثقفغعهخحجدشسيبلاتنمكطئءؤرىةوزظذ';
const toAr = new Map([...EN].map((c, i) => [c, AR[i]]));
toAr.set('b', 'لا');
for (const [k, v] of Object.entries({ H: 'أ', Y: 'إ', N: 'آ', G: 'لأ', T: 'لإ', B: 'لآ', K: '،', P: '؛', '?': '؟', J: 'ـ' })) toAr.set(k, v);
const toEn = new Map([...toAr].filter(([, v]) => v.length === 1).map(([k, v]) => [v, k]));
const LAM = { 'لأ': 'G', 'لإ': 'T', 'لآ': 'B' };

export const englishToArabic = (s) => [...s].map((c) => toAr.get(c) ?? toAr.get(c.toLowerCase()) ?? c).join('');

export function arabicToEnglish(s) {
  // «لا» تأتي من b أو من gh، و gh تكثر قبل t مثل light
  return s.replace(/لا(?=ف)/g, 'gh').replace(/لا/g, 'b').replace(/ل[أإآ]/g, (x) => LAM[x]).replace(/[^\x00-\x7F]/g, (c) => toEn.get(c) ?? c);
}

export function fixKeyboard(text, mode = 'auto') {
  const ar = (text.match(/[\u0621-\u064A]/g) || []).length;
  const en = (text.match(/[a-z]/gi) || []).length;
  const back = mode === 'auto' ? ar > en : mode === 'en';
  return { text: back ? arabicToEnglish(text) : englishToArabic(text), to: back ? 'en' : 'ar' };
}
