const ORDER = 'أبجدهوزحطيكلمنسعفصقرشتثخذضظغ';
const VALUES = new Map([...ORDER].map((c, i) => [c, i < 9 ? i + 1 : i < 18 ? (i - 8) * 10 : (i - 17) * 100]));
for (const [from, to] of [['ا', 'أ'], ['إ', 'أ'], ['آ', 'أ'], ['ٱ', 'أ'], ['ء', 'أ'], ['ؤ', 'و'], ['ئ', 'ي'], ['ى', 'ي'], ['ة', 'ه']]) VALUES.set(from, VALUES.get(to));

export const abjad = (text) => [...text].reduce((n, c) => n + (VALUES.get(c) || 0), 0);
export const letterValues = (word) => [...word].filter((c) => VALUES.has(c)).map((c) => [c, VALUES.get(c)]);
