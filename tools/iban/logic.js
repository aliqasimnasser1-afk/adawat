const LENGTHS = { SA: 24, AE: 23, KW: 30, BH: 22, QA: 29, OM: 23, JO: 30, EG: 29, LB: 28, IQ: 23, PS: 29, TN: 24, MR: 27, LY: 25, SD: 18, DJ: 27, TR: 26, PK: 24, GB: 22, DE: 22, FR: 27, ES: 24, IT: 27, NL: 18, BE: 16, CH: 21, AT: 20, SE: 24 };
const NAMES = { SA: 'السعودية', AE: 'الإمارات', KW: 'الكويت', BH: 'البحرين', QA: 'قطر', OM: 'عُمان', JO: 'الأردن', EG: 'مصر', LB: 'لبنان', IQ: 'العراق', PS: 'فلسطين', TN: 'تونس', MR: 'موريتانيا', LY: 'ليبيا', SD: 'السودان', DJ: 'جيبوتي', TR: 'تركيا', PK: 'باكستان', GB: 'بريطانيا', DE: 'ألمانيا', FR: 'فرنسا', ES: 'إسبانيا', IT: 'إيطاليا', NL: 'هولندا', BE: 'بلجيكا', CH: 'سويسرا', AT: 'النمسا', SE: 'السويد' };
const SAUDI = { '05': 'مصرف الإنماء', 10: 'البنك الأهلي السعودي', 15: 'بنك البلاد', 20: 'بنك الرياض', 30: 'البنك العربي الوطني', 45: 'البنك السعودي الأول', 55: 'البنك السعودي الفرنسي', 60: 'بنك الجزيرة', 65: 'البنك السعودي للاستثمار', 80: 'مصرف الراجحي' };

export function checkIban(input) {
  const iban = input.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s-]/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) return { iban, error: 'يبدأ الآيبان بحرفين ثم أرقام، مثل SA03.' };
  const code = iban.slice(0, 2);
  const need = LENGTHS[code];
  if (need && iban.length !== need) return { iban, error: `طول آيبان ${NAMES[code]} يجب أن يكون ${need} خانة، والمكتوب ${iban.length}.` };
  if (!need && (iban.length < 15 || iban.length > 34)) return { iban, error: 'طول الآيبان غير صحيح.' };
  let rest = 0;
  for (const c of iban.slice(4) + iban.slice(0, 4)) for (const d of String(parseInt(c, 36))) rest = (rest * 10 + Number(d)) % 97;
  if (rest !== 1) return { iban, error: 'رقم التحقق لا يطابق. راجع الأرقام، فيه رقم خطأ أو ناقص.' };
  return { iban, valid: true, country: NAMES[code] || code, bank: code === 'SA' ? SAUDI[iban.slice(4, 6)] : undefined, spaced: iban.replace(/(.{4})(?=.)/g, '$1 ') };
}
