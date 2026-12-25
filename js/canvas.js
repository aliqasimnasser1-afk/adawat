// حفظ محتوى canvas كملف مع رسائل واضحة
import { userError } from './ui.js';
import { t } from './i18n.js';

export const MAX_PIXELS = 100e6;
export function newCanvas(width, height) {
  if (!(width >= 1 && height >= 1)) throw userError(t('المقاس الناتج صغير جدًا.'));
  if (width * height > MAX_PIXELS) throw userError(t('المقاس الناتج كبير جدًا. استخدم صورًا أصغر.'));
  const c = document.createElement('canvas');
  c.width = Math.round(width);
  c.height = Math.round(height);
  return c;
}
export async function saveCanvas(canvas, type = 'image/png', quality = 0.92) {
  const blob = await new Promise((r) => canvas.toBlob(r, type, quality));
  if (!blob) throw userError(t('تعذّر حفظ الصورة بهذا المقاس. جرّب صورة أصغر.'));
  return blob;
}
