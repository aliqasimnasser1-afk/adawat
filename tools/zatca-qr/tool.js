import { h, fields, message, download, copyButton, resultRows } from '../../js/ui.js';
import { matrix, toSvg } from '../qr/logic.js';
import { money, round } from '../../js/format.js';
import { invoiceQr } from './logic.js';

const localNow = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    if (!v.seller.trim() && !v.vatNumber && v.total == null) return out.replaceChildren(message('اكتب بيانات الفاتورة ويظهر الرمز هنا.'));
    const time = new Date(v.time);
    if (Number.isNaN(time.getTime())) return out.replaceChildren(message('اختر تاريخ الفاتورة ووقتها.', 'error'));
    if (v.total == null || Number.isNaN(v.total) || v.rate == null || Number.isNaN(v.rate) || v.rate < 0) return out.replaceChildren(message('اكتب مبلغ الفاتورة ونسبة الضريبة.', 'error'));
    const vat = round(v.total - v.total / (1 + v.rate / 100));
    const digits = v.vatNumber.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g, '');
    const r = invoiceQr({ seller: v.seller, vatNumber: digits, time, total: v.total, vat });
    if (r.error) return out.replaceChildren(message(r.error, 'error'));
    const svg = toSvg(matrix(r.text));
    const img = h('div', { class: 'qr', role: 'img', 'aria-label': 'رمز الفاتورة' });
    img.innerHTML = svg;
    out.replaceChildren(img, resultRows([['الإجمالي مع الضريبة', money(v.total)], ['الضريبة', money(vat)]]), h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn', onclick: () => download(svg, 'invoice-qr.svg', 'image/svg+xml') }, 'تنزيل SVG'), copyButton(() => r.text, 'نسخ النص المرمّز')));
  };
  const form = fields([
    { id: 'seller', type: 'text', label: 'اسم المنشأة كما في السجل الضريبي' },
    { id: 'vatNumber', type: 'text', label: 'الرقم الضريبي', ltr: true, placeholder: '3xxxxxxxxxxxxx3' },
    { id: 'time', type: 'datetime-local', label: 'تاريخ الفاتورة ووقتها', value: localNow() },
    { id: 'total', type: 'number', label: 'الإجمالي شامل الضريبة' },
    { id: 'rate', type: 'number', label: 'نسبة الضريبة', value: 15, suffix: '%' },
  ], update);
  root.append(h('style', {}, '.qr { max-width: 260px; margin: 0 auto 12px; } .qr svg { display: block; width: 100%; }'),
    h('div', { class: 'split' }, form.root, out),
    h('p', { class: 'note' }, 'الرمز يغطي حقول المرحلة الأولى (الإصدار) فقط. منشآت المرحلة الثانية تحتاج إلى نظام مربوط بهيئة الزكاة والضريبة والجمارك.'));
  update(form.read());
}
