import { imageBatch } from '../../js/batch.js';
import { render, FORMATS } from '../../js/image.js';
import { rename } from '../../js/names.js';
import { fileSize } from '../../js/format.js';
import { userError } from '../../js/ui.js';
import { targetSize } from './logic.js';
import { t } from '../../js/i18n.js';

const px = (v) => v.mode === 'px';

export default (root) => imageBatch(root, {
  action: t('تغيير المقاس'),
  busy: t('جارٍ تغيير المقاس...'),
  specs: [
    { id: 'mode', type: 'choice', label: t('الطريقة'), options: [['px', t('بالبكسل')], ['percent', t('بالنسبة')]] },
    { id: 'width', type: 'number', label: t('العرض'), suffix: t('بكسل'), placeholder: '1080', when: px },
    { id: 'height', type: 'number', label: t('الارتفاع'), suffix: t('بكسل'), placeholder: t('تلقائي'), when: px },
    { id: 'keep', type: 'check', label: t('الحفاظ على التناسب'), value: true, when: px },
    { id: 'percent', type: 'number', label: t('النسبة من الأصل'), suffix: '%', value: '50', when: (v) => !px(v) },
  ],
  process: async (bitmap, file, o) => {
    const size = targetSize(bitmap.width, bitmap.height, o);
    if (size.error) throw userError(size.error);
    const type = FORMATS[file.type] ? file.type : 'image/png';
    const blob = await render(bitmap, { ...size, type, quality: 0.92 });
    return { blob, name: rename(file.name, `${size.width}x${size.height}`, FORMATS[type]), info: t`${size.width} × ${size.height} بكسل، ${fileSize(blob.size)}` };
  },
});
