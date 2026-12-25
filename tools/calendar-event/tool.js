import { h, fields, actionButton, download, userError } from '../../js/ui.js';
import { toIcs } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const form = fields([
    { id: 'title', type: 'text', label: t('عنوان الموعد'), wide: true },
    { id: 'allDay', type: 'check', label: t('طوال اليوم') },
    { id: 'start', type: 'datetime-local', label: t('البداية') },
    { id: 'end', type: 'datetime-local', label: t('النهاية'), hint: t('اتركها فارغة لمدة ساعة') },
    { id: 'place', type: 'text', label: t('المكان أو الرابط') },
    { id: 'remind', type: 'select', label: t('التذكير'), options: [['0', t('بدون')], ['10', t('قبل 10 دقائق')], ['30', t('قبل نصف ساعة')], ['60', t('قبل ساعة')], ['1440', t('قبل يوم')]], value: '30' },
    { id: 'notes', type: 'textarea', label: t('ملاحظات'), rows: 3, wide: true },
  ], () => { status.textContent = ''; });
  const { btn, status } = actionButton(t('تنزيل ملف الموعد'), t('جارٍ الإنشاء...'), () => {
    const v = form.read();
    if (!v.title.trim()) throw userError(t('اكتب عنوان الموعد.'));
    if (!v.start) throw userError(t('اختر وقت البداية.'));
    const hourLater = new Date(new Date(v.start).getTime() + 3600000);
    const end = v.end || (v.allDay ? v.start : new Date(hourLater - hourLater.getTimezoneOffset() * 60000).toISOString().slice(0, 16));
    if (new Date(end) < new Date(v.start)) throw userError(t('وقت النهاية قبل البداية.'));
    download(toIcs({ ...v, title: v.title.trim(), end, remind: Number(v.remind), uid: `${crypto.randomUUID()}@adawat` }), 'event.ics', 'text/calendar;charset=utf-8');
    return t('نُزّل الملف. افتحه ليُضاف الموعد إلى تقويمك، أو أرسله لمن تدعوه.');
  });
  root.append(form.root, h('div', { class: 'actions' }, btn), status);
}
