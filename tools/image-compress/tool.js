import { imageBatch } from '../../js/batch.js';
import { render, FORMATS } from '../../js/image.js';
import { rename } from '../../js/names.js';
import { fileSize } from '../../js/format.js';
import { fitWithin, savings } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => imageBatch(root, {
  action: t('ضغط الصور'),
  busy: t('جارٍ الضغط...'),
  specs: [
    { id: 'q', type: 'range', label: t('الجودة:'), value: 70, min: 10, max: 95, step: 5, suffix: '%' },
    { id: 'type', type: 'choice', label: t('الصيغة'), options: [['image/jpeg', 'JPG'], ['image/webp', t('WebP (أصغر)')]] },
    { id: 'max', type: 'select', label: t('أقصى بُعد'), options: [[0, t('المقاس الأصلي')], [3840, t('3840 بكسل')], [1920, t('1920 بكسل')], [1280, t('1280 بكسل')], [800, t('800 بكسل')]] },
  ],
  process: async (bitmap, file, { q, type, max }) => {
    const blob = await render(bitmap, { ...fitWithin(bitmap.width, bitmap.height, Number(max)), type, quality: q / 100 });
    if (blob.size >= file.size) return { blob: file, name: file.name, info: t`${fileSize(file.size)}. الصورة مضغوطة من قبل، فأبقينا النسخة الأصلية.` };
    return { blob, name: rename(file.name, t('مضغوطة'), FORMATS[type]), info: savings(file.size, blob.size) };
  },
});
