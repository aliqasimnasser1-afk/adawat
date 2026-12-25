/** efficiency: كيلومتر لكل لتر */
export function fuelCost({ distance, efficiency, price, people = 1, round = false }) {
  const km = distance * (round ? 2 : 1);
  const liters = km / efficiency;
  const cost = liters * price;
  return { km, liters, cost, each: cost / people, perKm: price / efficiency };
}
