export function electricity({ watts, hours, days = 30, count = 1, price }) {
  const kwh = (watts * hours * days * count) / 1000;
  return { kwh, cost: kwh * price, daily: (kwh / days) * price };
}
