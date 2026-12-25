import { imageBatch } from '../../js/batch.js';
import { render, FORMATS } from '../../js/image.js';
import { rename } from '../../js/names.js';
import { TARGETS, hasQuality } from './logic.js';

export default (root) => imageBatch(root, {
  action: 'تحويل الصور',
  busy: 'جارٍ التحويل...',
  specs: [
    { id: 'type', type: 'choice', label: 'حوّل إلى', options: TARGETS },
    { id: 'q', type: 'range', label: 'الجودة:', value: 90, min: 30, max: 100, step: 5, suffix: '%', when: (v) => hasQuality(v.type) },
  ],
  process: async (bitmap, file, { type, q }) => ({
    blob: await render(bitmap, { width: bitmap.width, height: bitmap.height, type, quality: q / 100 }),
    name: rename(file.name, '', FORMATS[type]),
  }),
});
