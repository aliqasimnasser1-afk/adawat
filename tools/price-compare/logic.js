export const UNITS = { g: ['weight', 0.001], kg: ['weight', 1], ml: ['volume', 0.001], l: ['volume', 1], piece: ['piece', 1] };
export const PER = { weight: 'للكيلو', volume: 'للتر', piece: 'للحبة' };

/** يرتب المنتجات من الأوفر. items: [{ name, price, size, unit, qty }] */
export function comparePrices(items) {
  const kinds = new Set(items.map((i) => UNITS[i.unit][0]));
  if (kinds.size > 1) return { error: 'قارن منتجات بوحدة من نفس النوع: وزن أو حجم أو حبات.' };
  const list = items.map((i) => ({ ...i, unitPrice: i.price / (i.size * UNITS[i.unit][1] * (i.qty || 1)) })).sort((a, b) => a.unitPrice - b.unitPrice);
  return { list, per: PER[[...kinds][0]], saving: (1 - list[0].unitPrice / list.at(-1).unitPrice) * 100 };
}
