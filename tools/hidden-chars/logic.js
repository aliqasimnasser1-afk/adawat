import { t } from '../../js/i18n.js';
const NAMES = {
  0x00A0: t('مسافة غير قابلة للكسر'), 0x00AD: t('شرطة اختيارية'), 0x061C: t('علامة اتجاه عربية'), 0x0640: t('تطويل'),
  0x200B: t('مسافة صفرية'), 0x200C: t('فاصل صفري'), 0x200D: t('واصل صفري'), 0x200E: t('علامة يسار لليمين'), 0x200F: t('علامة يمين لليسار'),
  0x202A: t('بداية اتجاه يسار'), 0x202B: t('بداية اتجاه يمين'), 0x202C: t('نهاية الاتجاه'), 0x202D: t('فرض اتجاه اليسار'), 0x202E: t('فرض اتجاه اليمين'),
  0x202F: t('مسافة ضيقة'), 0x2028: t('فاصل أسطر'), 0x2029: t('فاصل فقرات'), 0x2060: t('واصل كلمات'), 0x2066: t('عزل اتجاه يسار'), 0x2067: t('عزل اتجاه يمين'), 0x2068: t('عزل اتجاه تلقائي'), 0x2069: t('نهاية العزل'),
  0x3000: t('مسافة عريضة'), 0xFEFF: t('علامة ترتيب البايت BOM'), 0xFFFC: t('مكان عنصر مفقود'), 0x0009: t('مسافة جدولة Tab'),
};
const isHidden = (cp) => cp in NAMES || (cp < 32 && cp !== 10 && cp !== 13) || (cp >= 0x7F && cp < 0xA0) || (cp >= 0x2000 && cp <= 0x200A) || (cp >= 0xE0000 && cp <= 0xE007F);

/** يرجع [{ code, name, count, places: ['سطر:حرف'] }] */
export function findHidden(text) {
  const found = new Map();
  text.split('\n').forEach((line, l) => [...line].forEach((c, i) => {
    const cp = c.codePointAt(0);
    if (!isHidden(cp)) return;
    const e = found.get(cp) || { code: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`, name: NAMES[cp] || (cp >= 0x2000 && cp <= 0x200A ? t('مسافة خاصة') : t('رمز تحكم')), count: 0, places: [] };
    e.count++;
    if (e.places.length < 5) e.places.push(`${l + 1}:${i + 1}`);
    found.set(cp, e);
  }));
  return [...found.values()].sort((a, b) => b.count - a.count);
}
export const removeHidden = (text) => [...text].filter((c) => { const cp = c.codePointAt(0); return cp === 9 || cp === 0x0640 || !isHidden(cp) || /\s/.test(c); }).map((c) => (/[^\S\n\r\t]/.test(c) ? ' ' : c)).join('');
