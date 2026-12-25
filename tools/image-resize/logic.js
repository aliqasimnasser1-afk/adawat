import { t } from '../../js/i18n.js';
/** يحسب المقاس الجديد. بُعد واحد يكفي والآخر يُحسب من التناسب */
export function targetSize(w, h, { mode, percent, width, height, keep }) {
  if (mode === 'percent') {
    if (!(percent > 0 && percent <= 400)) return { error: t('النسبة بين 1% و400%.') };
    return { width: Math.max(1, Math.round((w * percent) / 100)), height: Math.max(1, Math.round((h * percent) / 100)) };
  }
  const ok = (n) => Number.isInteger(n) && n >= 1 && n <= 12000;
  if (width == null && height == null) return { error: t('اكتب العرض أو الارتفاع.') };
  if ((width != null && !ok(width)) || (height != null && !ok(height))) return { error: t('الأبعاد أعداد صحيحة من 1 إلى 12000 بكسل.') };
  if (width != null && height != null && !keep) return { width, height };
  const scale = Math.min(width == null ? Infinity : width / w, height == null ? Infinity : height / h);
  return { width: Math.max(1, Math.round(w * scale)), height: Math.max(1, Math.round(h * scale)) };
}
