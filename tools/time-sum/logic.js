import { t } from '../../js/i18n.js';
const latin = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

/** كل سطر أو فاصلة مدة: 1:30 أو 1:30:15 أو 45 (دقائق)، والسالب يُطرح. الناتج بالثواني */
export function sumTimes(text) {
  let total = 0;
  let count = 0;
  for (const raw of latin(text).split(/[\n,،+]+/).map((x) => x.trim()).filter(Boolean)) {
    const m = /^(-?)\s*(\d+)(?::([0-5]?\d))?(?::([0-5]?\d))?$/.exec(raw);
    if (!m) return { error: t`لم نفهم «${raw}». اكتبها مثل 1:30.` };
    const s = m[3] == null ? +m[2] * 60 : +m[2] * 3600 + +m[3] * 60 + +(m[4] || 0);
    total += m[1] ? -s : s;
    count++;
  }
  return { total, count };
}
export function hms(sec) {
  const a = Math.abs(sec);
  const s = a % 60;
  return `${sec < 0 ? '-' : ''}${Math.floor(a / 3600)}:${String(Math.floor((a % 3600) / 60)).padStart(2, '0')}${s ? `:${String(s).padStart(2, '0')}` : ''}`;
}
