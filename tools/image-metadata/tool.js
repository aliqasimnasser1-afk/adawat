import { h, dropzone, download, message, resultRows } from '../../js/ui.js';
import { rename } from '../../js/names.js';
import { fileSize } from '../../js/format.js';
import { inspect } from './logic.js';

export default function mount(root) {
  const out = h('div', { class: 'work-inner', 'aria-live': 'polite' });
  const card = (file, r) => {
    const i = r.info;
    const rows = [
      ['الموقع', i.gps ? `${i.gps[0].toFixed(5)}, ${i.gps[1].toFixed(5)}` : i.hasGps ? 'موجود' : 'لا يوجد'],
      i.camera && ['الجهاز', i.camera], i.date && ['وقت التصوير', i.date], i.software && ['البرنامج', i.software], i.author && ['المصوّر', i.author],
      ['البيانات المخفية', r.found.length ? r.found.join('، ') : 'لا توجد'],
    ].filter(Boolean);
    return h('div', { class: 'result' }, h('p', {}, h('strong', {}, h('bdi', {}, file.name))), resultRows(rows),
      r.found.length ? h('button', { type: 'button', class: 'btn', onclick: () => download(new Blob([r.clean], { type: file.type }), rename(file.name, 'بدون-بيانات', file.type === 'image/png' ? 'png' : 'jpg')) }, `تنزيل بدون البيانات (${fileSize(r.clean.length)})`) : message('الصورة نظيفة، شاركها مباشرة.'));
  };
  root.append(dropzone({
    accept: 'image/jpeg,image/png', multiple: true, label: 'اختر صور JPG أو PNG', onFiles: async (files) => {
      out.replaceChildren(message('جارٍ الفحص...'));
      const cards = [];
      for (const f of files) {
        const r = inspect(new Uint8Array(await f.arrayBuffer()));
        cards.push(r ? card(f, r) : message(`لا نستطيع فحص ${f.name}. الأداة تدعم JPG وPNG السليمة فقط.`, 'error'));
      }
      out.replaceChildren(...cards);
    },
  }), out, h('p', { class: 'note' }, 'تُحذف البيانات بدون إعادة ضغط، فتبقى جودة الصورة كما هي.'));
}
