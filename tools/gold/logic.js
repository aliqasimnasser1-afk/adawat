/** making: أجرة الجرام، vat: نسبة الضريبة */
export function goldPrice({ ounce, gram24, weight, karat, making = 0, vat = 0 }) {
  const pure = gram24 ?? ounce / 31.1034768;
  const gram = (pure * karat) / 24;
  const metal = gram * weight;
  const work = making * weight;
  const tax = ((metal + work) * vat) / 100;
  return { gram, metal, work, tax, total: metal + work + tax };
}
