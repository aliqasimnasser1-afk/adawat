/** الإيداع في نهاية كل شهر والعائد يتركب شهريًا */
export function savings({ start = 0, monthly = 0, rate = 0, years }) {
  const r = rate / 1200;
  const byYear = [];
  let balance = start;
  for (let m = 1; m <= Math.round(years * 12); m++) {
    balance = balance * (1 + r) + monthly;
    if (m % 12 === 0) byYear.push({ year: m / 12, balance, paid: start + monthly * m });
  }
  const paid = start + monthly * Math.round(years * 12);
  return { balance, paid, growth: balance - paid, byYear };
}
