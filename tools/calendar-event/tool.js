import { h, fields, actionButton, download, userError } from '../../js/ui.js';
import { toIcs } from './logic.js';

export default function mount(root) {
  const form = fields([
    { id: 'title', type: 'text', label: 'عنوان الموعد', wide: true },
    { id: 'allDay', type: 'check', label: 'طوال اليوم' },
    { id: 'start', type: 'datetime-local', label: 'البداية' },
    { id: 'end', type: 'datetime-local', label: 'النهاية', hint: 'اتركها فارغة لمدة ساعة' },
    { id: 'place', type: 'text', label: 'المكان أو الرابط' },
    { id: 'remind', type: 'select', label: 'التذكير', options: [['0', 'بدون'], ['10', 'قبل 10 دقائق'], ['30', 'قبل نصف ساعة'], ['60', 'قبل ساعة'], ['1440', 'قبل يوم']], value: '30' },
    { id: 'notes', type: 'textarea', label: 'ملاحظات', rows: 3, wide: true },
  ], () => { status.textContent = ''; });
  const { btn, status } = actionButton('تنزيل ملف الموعد', 'جارٍ الإنشاء...', () => {
    const v = form.read();
    if (!v.title.trim()) throw userError('اكتب عنوان الموعد.');
    if (!v.start) throw userError('اختر وقت البداية.');
    const hourLater = new Date(new Date(v.start).getTime() + 3600000);
    const end = v.end || (v.allDay ? v.start : new Date(hourLater - hourLater.getTimezoneOffset() * 60000).toISOString().slice(0, 16));
    if (new Date(end) < new Date(v.start)) throw userError('وقت النهاية قبل البداية.');
    download(toIcs({ ...v, title: v.title.trim(), end, remind: Number(v.remind), uid: `${crypto.randomUUID()}@adawat` }), 'event.ics', 'text/calendar;charset=utf-8');
    return 'نُزّل الملف. افتحه ليُضاف الموعد إلى تقويمك، أو أرسله لمن تدعوه.';
  });
  root.append(form.root, h('div', { class: 'actions' }, btn), status);
}
