export function monthlyFor({ target, start = 0, months, rate = 0 }) {
  const r = rate / 1200;
  const grown = start * (1 + r) ** months;
  const need = Math.max(0, target - grown);
  return r ? (need * r) / ((1 + r) ** months - 1) : need / months;
}
export function monthsFor({ target, start = 0, monthly }) {
  return Math.max(0, Math.ceil((target - start) / monthly));
}
