/** rows: [{ score, max, weight }] */
export function weighted(rows) {
  const weight = rows.reduce((n, r) => n + r.weight, 0);
  const sum = rows.reduce((n, r) => n + (r.score / r.max) * r.weight, 0);
  return { weight, sum, percent: weight ? (sum / weight) * 100 : 0 };
}
/** الدرجة المطلوبة من 100 في الوزن المتبقي للوصول إلى الهدف */
export const needed = (rows, target) => { const r = weighted(rows); return r.weight >= 100 ? null : ((target - r.sum) / (100 - r.weight)) * 100; };
