import { round } from '../../js/format.js';

/** الخصم الإضافي يُطبق على السعر بعد الخصم الأول، وليس على السعر الأصلي */
export function discount(price, first, second = 0) {
  const final = round(price * (1 - first / 100) * (1 - second / 100));
  return { final, saved: round(price - final), effective: price ? round(((price - final) / price) * 100) : 0 };
}
