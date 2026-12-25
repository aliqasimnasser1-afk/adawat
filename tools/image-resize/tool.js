import { imageBatch } from '../../js/batch.js';
import { render, FORMATS } from '../../js/image.js';
import { rename } from '../../js/names.js';
import { fileSize } from '../../js/format.js';
import { userError } from '../../js/ui.js';
import { targetSize } from './logic.js';

const px = (v) => v.mode === 'px';

export default (root) => imageBatch(root, {
  action: 'تغيير المقاس',
  busy: 'جارٍ تغيير المقاس...',
  specs: [
    { id: 'mode', type: 'choice', label: 'الطريقة', options: [['px', 'بالبكسل'], ['percent', 'بالنسبة']] },
    { id: 'width', type: 'number', label: 'العرض', suffix: 'بكسل', placeholder: '1080', when: px },
    { id: 'height', type: 'number', label: 'الارتفاع', suffix: 'بكسل', placeholder: 'تلقائي', when: px },
    { id: 'keep', type: 'check', label: 'الحفاظ على التناسب', value: true, when: px },
    { id: 'percent', type: 'number', label: 'النسبة من الأصل', suffix: '%', value: '50', when: (v) => !px(v) },
  ],
  process: async (bitmap, file, o) => {
    const size = targetSize(bitmap.width, bitmap.height, o);
    if (size.error) throw userError(size.error);
    const type = FORMATS[file.type] ? file.type : 'image/png';
    const blob = await render(bitmap, { ...size, type, quality: 0.92 });
    return { blob, name: rename(file.name, `${size.width}x${size.height}`, FORMATS[type]), info: `${size.width} × ${size.height} بكسل، ${fileSize(blob.size)}` };
  },
});
