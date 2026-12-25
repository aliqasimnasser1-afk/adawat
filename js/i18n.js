// لغة الواجهة. النص العربي هو المفتاح، والترجمة في js/en.js الذي تحمّله الصفحات الإنجليزية فقط
export const isEn = globalThis.document?.documentElement.lang === 'en';

/** مفتاح القالب: `عدد ${x} من ${y}` يصير «عدد {0} من {1}» */
export const keyOf = (strings) => strings.reduce((all, s, i) => `${all}{${i - 1}}${s}`);
export const fill = (text, values) => text.replace(/\{(\d)\}/g, (_, i) => values[i]);

/** t('نص') أو t`نص ${قيمة}`. المعامل الثاني ترجمة خاصة بهذا الموضع: t('من', 'Out of') */
export function t(text, ...values) {
  if (typeof text !== 'string') {
    const key = keyOf(text);
    return fill((isEn && globalThis.adawatEn[key]) || key, values);
  }
  if (!isEn) return text;
  return values[0] ?? globalThis.adawatEn[text] ?? text;
}
