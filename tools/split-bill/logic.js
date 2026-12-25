/** round: يقرّب نصيب الشخص للأعلى إلى أقرب 1 أو 5 */
export function splitBill({ total, people, tip = 0, round = 0 }) {
  const withTip = total * (1 + tip / 100);
  const exact = withTip / people;
  const share = round ? Math.ceil(Number((exact / round).toFixed(6))) * round : exact;
  return { tip: withTip - total, withTip, share, extra: share * people - withTip };
}
