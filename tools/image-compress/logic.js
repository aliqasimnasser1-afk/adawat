import { fmt, fileSize } from '../../js/format.js';
import { t } from '../../js/i18n.js';

/** يصغر البعد الأطول إلى الحد دون تكبير الصور الصغيرة */
export function fitWithin(w, h, max) {
  const scale = max ? Math.min(1, max / Math.max(w, h)) : 1;
  return { width: Math.max(1, Math.round(w * scale)), height: Math.max(1, Math.round(h * scale)) };
}
export function savings(before, after) {
  return t`من \u2066${fileSize(before)}\u2069 إلى \u2066${fileSize(after)}\u2069، أصغر بنسبة ${fmt((1 - after / before) * 100, 0)}%`;
}
