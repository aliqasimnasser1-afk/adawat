export const percentOf = (p, n) => (p / 100) * n;
export const whatPercent = (part, whole) => (whole === 0 ? null : (part / whole) * 100);
export const change = (from, to) => (from === 0 ? null : ((to - from) / Math.abs(from)) * 100);
