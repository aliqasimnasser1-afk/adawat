import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { bmi } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'kg', type: 'number', label: t('الوزن'), suffix: t('كجم'), placeholder: '70' },
    { id: 'cm', type: 'number', label: t('الطول'), suffix: t('سم'), placeholder: '172' },
  ],
  compute: ({ kg, cm }) => {
    if (cm < 100 || cm > 250) return { error: t('اكتب الطول بالسنتيمتر، بين 100 و250.') };
    if (kg < 20 || kg > 400) return { error: t('اكتب الوزن بالكيلوجرام، بين 20 و400.') };
    const r = bmi(kg, cm);
    return { rows: [[t('مؤشر كتلة الجسم'), fmt(r.value, 1), { main: true }], [t('التصنيف'), r.level], [t('الوزن الطبيعي لطولك'), t`من ${fmt(r.min, 1)} إلى ${fmt(r.max, 1)} كجم`]] };
  },
  note: t('المؤشر للبالغين من عمر 20 سنة، ولا يفرّق بين العضلات والدهون، ولا يناسب الحوامل. استشر طبيبك لتقييم صحتك.'),
});
