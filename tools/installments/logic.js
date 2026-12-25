import { round } from '../../js/format.js';

/** reducing: الربح على الرصيد المتبقي. flat: الربح على كامل المبلغ طول المدة */
export function installments(amount, rate, months, type) {
  const r = rate / 1200;
  let monthly;
  if (type === 'flat') monthly = (amount * (1 + (rate / 100) * (months / 12))) / months;
  else monthly = r === 0 ? amount / months : (amount * r) / (1 - (1 + r) ** -months);
  const total = monthly * months;
  return { monthly: round(monthly), total: round(total), profit: round(total - amount) };
}
