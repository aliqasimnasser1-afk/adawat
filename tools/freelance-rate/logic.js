export function hourlyRate({ income, costs = 0, days = 5, hours = 5, weeksOff = 5, margin = 10 }) {
  const billable = (52 - weeksOff) * days * hours;
  const yearly = (income + costs) * 12 * (1 + margin / 100);
  const hour = yearly / billable;
  return { hour, day: hour * hours, billable, yearly };
}
