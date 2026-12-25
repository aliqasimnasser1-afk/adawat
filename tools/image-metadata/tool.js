import { h, dropzone, download, message, resultRows } from '../../js/ui.js';
import { rename } from '../../js/names.js';
import { fileSize } from '../../js/format.js';
import { inspect } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'work-inner', 'aria-live': 'polite' });
  const card = (file, r) => {
    const i = r.info;
    const rows = [
      [t('الموقع'), i.gps ? `${i.gps[0].toFixed(5)}, ${i.gps[1].toFixed(5)}` : i.hasGps ? t('موجود') : t('لا يوجد')],
      i.camera && [t('الجهاز'), i.camera], i.date && [t('وقت التصوير'), i.date], i.software && [t('البرنامج'), i.software], i.author && [t('المصوّر'), i.author],
      [t('البيانات المخفية'), r.found.length ? r.found.join(t('، ')) : t('لا توجد')],
    ].filter(Boolean);
    return h('div', { class: 'result' }, h('p', {}, h('strong', {}, h('bdi', {}, file.name))), resultRows(rows),
      r.found.length ? h('button', { type: 'button', class: 'btn', icon: 'download', onclick: () => download(new Blob([r.clean], { type: file.type }), rename(file.name, t('بدون-بيانات'), file.type === 'image/png' ? 'png' : 'jpg')) }, t`تنزيل بدون البيانات (${fileSize(r.clean.length)})`) : message(t('الصورة نظيفة، شاركها مباشرة.')));
  };
  root.append(dropzone({
    accept: 'image/jpeg,image/png', multiple: true, label: t('اختر صور JPG أو PNG'), onFiles: async (files) => {
      out.replaceChildren(message(t('جارٍ الفحص...')));
      const cards = [];
      for (const f of files) {
        const r = inspect(new Uint8Array(await f.arrayBuffer()));
        cards.push(r ? card(f, r) : message(t`لا نستطيع فحص ${f.name}. الأداة تدعم JPG وPNG السليمة فقط.`, 'error'));
      }
      out.replaceChildren(...cards);
    },
  }), out, h('p', { class: 'note' }, t('تُحذف البيانات بدون إعادة ضغط، فتبقى جودة الصورة كما هي.')));
}
