// قراءة الصور وحفظها داخل المتصفح
import { userError } from './ui.js';
import { t } from './i18n.js';

export const IMAGE_ACCEPT = 'image/*';
export const FORMATS = { 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/png': 'png' };
const MAX_PIXELS = 100e6;

export async function loadImage(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw userError(/hei[cf]/i.test(file.type + file.name)
      ? t`المتصفح لا يقرأ صيغة HEIC: ${file.name}. احفظ الصورة بصيغة JPG أولًا.`
      : t`تعذّر فتح ${file.name}. تأكد أنه ملف صورة سليم.`);
  }
}

/** يرسم الجزء المطلوب بالمقاس المطلوب. JPG لا يدعم الشفافية فتكون خلفيته بيضاء */
export async function render(bitmap, { width, height, type, quality = 0.9, crop = { x: 0, y: 0, w: bitmap.width, h: bitmap.height } }) {
  if (width * height > MAX_PIXELS) throw userError(t('المقاس كبير جدًا. اختر أبعادًا أصغر.'));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (type === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, width, height); }
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, crop.x, crop.y, crop.w, crop.h, 0, 0, width, height);
  const blob = await new Promise((r) => canvas.toBlob(r, type, quality));
  if (!blob) throw userError(t('تعذّر حفظ الصورة بهذا المقاس. اختر أبعادًا أصغر.'));
  if (blob.type !== type) throw userError(t('متصفحك لا يدعم الحفظ بهذه الصيغة. اختر JPG أو PNG.'));
  return blob;
}
