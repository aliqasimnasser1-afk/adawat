export const toMinutes = (t) => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ''); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };

/** إذا كانت النهاية قبل البداية فالمدة تمتد إلى اليوم التالي */
export function timeDiff(from, to, breakMin = 0) {
  const a = toMinutes(from);
  const b = toMinutes(to);
  const span = (b - a + 1440) % 1440;
  return { span, net: span - breakMin, overnight: b < a };
}
export const hm = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
