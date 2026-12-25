import { imageBatch } from '../../js/batch.js';
import { render, FORMATS } from '../../js/image.js';
import { rename } from '../../js/names.js';
import { fileSize } from '../../js/format.js';
import { fitWithin, savings } from './logic.js';

export default (root) => imageBatch(root, {
  action: 'ضغط الصور',
  busy: 'جارٍ الضغط...',
  specs: [
    { id: 'q', type: 'range', label: 'الجودة:', value: 70, min: 10, max: 95, step: 5, suffix: '%' },
    { id: 'type', type: 'choice', label: 'الصيغة', options: [['image/jpeg', 'JPG'], ['image/webp', 'WebP (أصغر)']] },
    { id: 'max', type: 'select', label: 'أقصى بُعد', options: [[0, 'المقاس الأصلي'], [3840, '3840 بكسل'], [1920, '1920 بكسل'], [1280, '1280 بكسل'], [800, '800 بكسل']] },
  ],
  process: async (bitmap, file, { q, type, max }) => {
    const blob = await render(bitmap, { ...fitWithin(bitmap.width, bitmap.height, Number(max)), type, quality: q / 100 });
    if (blob.size >= file.size) return { blob: file, name: file.name, info: `${fileSize(file.size)}. الصورة مضغوطة من قبل، فأبقينا النسخة الأصلية.` };
    return { blob, name: rename(file.name, 'مضغوطة', FORMATS[type]), info: savings(file.size, blob.size) };
  },
});
