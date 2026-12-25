import { calculator } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { smsInfo } from './logic.js';

export default (root) => calculator(root, {
  specs: [
    { id: 'text', type: 'textarea', label: 'نص الرسالة' },
    { id: 'people', type: 'number', label: 'عدد المستلمين', value: 1 },
  ],
  compute: ({ text, people }) => {
    if (!text) return { idle: 'اكتب الرسالة ويظهر عددها هنا.' };
    if (!Number.isInteger(people) || people < 1) return { error: 'اكتب عدد مستلمين صحيحًا.' };
    const r = smsInfo(text);
    return { rows: [
      ['عدد الرسائل', fmt(r.parts), { main: true }],
      ['الحروف المحسوبة', fmt(r.length)],
      ['المتبقي في آخر رسالة', fmt(r.left)],
      ['الترميز', r.unicode ? 'عربي ورموز (70 حرفًا للرسالة)' : 'إنجليزي (160 حرفًا للرسالة)'],
      people > 1 && ['مجموع الرسائل لكل المستلمين', fmt(r.parts * people)],
    ].filter(Boolean) };
  },
});
