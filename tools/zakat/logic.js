export const NISAB_GRAMS = 85;
export const RATES = { hijri: 0.025, gregorian: 0.02577 }; // السنة الميلادية أطول بنحو 11 يومًا

export function zakat({ goldPrice, cash = 0, goldGrams = 0, goods = 0, owed = 0, debts = 0, year = 'hijri' }) {
  const nisab = goldPrice * NISAB_GRAMS;
  const total = Math.max(0, cash + goldGrams * goldPrice + goods + owed - debts);
  const due = total >= nisab;
  return { nisab, total, due, amount: due ? total * RATES[year] : 0 };
}
