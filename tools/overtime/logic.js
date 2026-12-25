/** المادة 107: أجر الساعة مضافًا إليه 50% من أجرها الأساسي */
export function overtime({ basic, allowances = 0, hours, dayHours = 8 }) {
  const monthHours = 30 * dayHours;
  const hour = (basic + allowances) / monthHours;
  const extra = (basic / monthHours) * 0.5;
  return { hour, rate: hour + extra, total: (hour + extra) * hours };
}
