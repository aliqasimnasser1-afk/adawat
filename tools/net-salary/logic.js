export const CAP = 45000; // أعلى أجر يدخل في اشتراك التأمينات

export function netSalary({ basic, housing = 0, other = 0, rate = 9.75, deductions = 0 }) {
  const gross = basic + housing + other;
  const base = Math.min(basic + housing, CAP);
  const insurance = (base * rate) / 100;
  return { gross, base, insurance, net: gross - insurance - deductions };
}
