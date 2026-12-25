import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { smsInfo } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'text', type: 'textarea', label: t('نص الرسالة') },
    { id: 'people', type: 'number', label: t('عدد المستلمين'), value: 1 },
  ],
  compute: ({ text, people }) => {
    if (!text) return { idle: t('اكتب الرسالة ويظهر عددها هنا.') };
    if (!Number.isInteger(people) || people < 1) return { error: t('اكتب عدد مستلمين صحيحًا.') };
    const r = smsInfo(text);
    return { rows: [
      [t('عدد الرسائل'), fmt(r.parts), { main: true }],
      [t('الحروف المحسوبة'), fmt(r.length)],
      [t('المتبقي في آخر رسالة'), fmt(r.left)],
      [t('الترميز'), r.unicode ? t('عربي ورموز (70 حرفًا للرسالة)') : t('إنجليزي (160 حرفًا للرسالة)')],
      people > 1 && [t('مجموع الرسائل لكل المستلمين'), fmt(r.parts * people)],
    ].filter(Boolean) };
  },
});
