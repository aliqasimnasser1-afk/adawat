export const fromPrice = (cost, price) => ({ price, profit: price - cost, margin: ((price - cost) / price) * 100, markup: ((price - cost) / cost) * 100 });
/** سعر البيع الذي يحقق هامشًا معينًا من السعر */
export const fromMargin = (cost, margin) => fromPrice(cost, cost / (1 - margin / 100));
