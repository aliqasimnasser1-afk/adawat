import { t } from '../../js/i18n.js';
const LENGTHS = { SA: 24, AE: 23, KW: 30, BH: 22, QA: 29, OM: 23, JO: 30, EG: 29, LB: 28, IQ: 23, PS: 29, TN: 24, MR: 27, LY: 25, SD: 18, DJ: 27, TR: 26, PK: 24, GB: 22, DE: 22, FR: 27, ES: 24, IT: 27, NL: 18, BE: 16, CH: 21, AT: 20, SE: 24 };
const NAMES = { SA: t('السعودية'), AE: t('الإمارات'), KW: t('الكويت'), BH: t('البحرين'), QA: t('قطر'), OM: t('عُمان'), JO: t('الأردن'), EG: t('مصر'), LB: t('لبنان'), IQ: t('العراق'), PS: t('فلسطين'), TN: t('تونس'), MR: t('موريتانيا'), LY: t('ليبيا'), SD: t('السودان'), DJ: t('جيبوتي'), TR: t('تركيا'), PK: t('باكستان'), GB: t('بريطانيا'), DE: t('ألمانيا'), FR: t('فرنسا'), ES: t('إسبانيا'), IT: t('إيطاليا'), NL: t('هولندا'), BE: t('بلجيكا'), CH: t('سويسرا'), AT: t('النمسا'), SE: t('السويد') };
const SAUDI = { '05': t('مصرف الإنماء'), 10: t('البنك الأهلي السعودي'), 15: t('بنك البلاد'), 20: t('بنك الرياض'), 30: t('البنك العربي الوطني'), 45: t('البنك السعودي الأول'), 55: t('البنك السعودي الفرنسي'), 60: t('بنك الجزيرة'), 65: t('البنك السعودي للاستثمار'), 80: t('مصرف الراجحي') };

export function checkIban(input) {
  const iban = input.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s-]/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) return { iban, error: t('يبدأ الآيبان بحرفين ثم أرقام، مثل SA03.') };
  const code = iban.slice(0, 2);
  const need = LENGTHS[code];
  if (need && iban.length !== need) return { iban, error: t`طول آيبان ${NAMES[code]} يجب أن يكون ${need} خانة، والمكتوب ${iban.length}.` };
  if (!need && (iban.length < 15 || iban.length > 34)) return { iban, error: t('طول الآيبان غير صحيح.') };
  let rest = 0;
  for (const c of iban.slice(4) + iban.slice(0, 4)) for (const d of String(parseInt(c, 36))) rest = (rest * 10 + Number(d)) % 97;
  if (rest !== 1) return { iban, error: t('رقم التحقق لا يطابق. راجع الأرقام، فيه رقم خطأ أو ناقص.') };
  return { iban, valid: true, country: NAMES[code] || code, bank: code === 'SA' ? SAUDI[iban.slice(4, 6)] : undefined, spaced: iban.replace(/(.{4})(?=.)/g, '$1 ') };
}
