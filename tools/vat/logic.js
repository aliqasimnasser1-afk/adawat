import { round } from '../../js/format.js';

export function vat(amount, rate, mode) {
  const base = mode === 'extract' ? round(amount / (1 + rate / 100)) : round(amount);
  const total = mode === 'extract' ? round(amount) : round(base * (1 + rate / 100));
  return { base, tax: round(total - base), total };
}
