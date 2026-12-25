/** المادة 84: نصف شهر عن كل سنة من أول خمس، ثم شهر عن كل سنة بعدها. المادة 85: نسب الاستقالة */
export function endOfService({ salary, years, reason = 'end' }) {
  const full = salary * (Math.min(years, 5) * 0.5 + Math.max(0, years - 5));
  const share = reason === 'end' ? 1 : years < 2 ? 0 : years <= 5 ? 1 / 3 : years < 10 ? 2 / 3 : 1;
  return { full, share, amount: full * share };
}
