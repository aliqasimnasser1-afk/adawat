import { h, fields, message, download, resultRows } from '../../js/ui.js';
import { matrix, toSvg } from '../qr/logic.js';
import { money, round } from '../../js/format.js';
import { invoiceQr } from './logic.js';
import { t } from '../../js/i18n.js';

const localNow = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    if (!v.seller.trim() && !v.vatNumber && v.total == null) return out.replaceChildren(message(t('اكتب بيانات الفاتورة ويظهر الرمز هنا.')));
    const time = new Date(v.time);
    if (Number.isNaN(time.getTime())) return out.replaceChildren(message(t('اختر تاريخ الفاتورة ووقتها.'), 'error'));
    if (v.total == null || Number.isNaN(v.total) || v.rate == null || Number.isNaN(v.rate) || v.rate < 0) return out.replaceChildren(message(t('اكتب مبلغ الفاتورة ونسبة الضريبة.'), 'error'));
    const vat = round(v.total - v.total / (1 + v.rate / 100));
    const digits = v.vatNumber.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g, '');
    const r = invoiceQr({ seller: v.seller, vatNumber: digits, time, total: v.total, vat });
    if (r.error) return out.replaceChildren(message(r.error, 'error'));
    const svg = toSvg(matrix(r.text));
    const img = h('div', { class: 'qr', role: 'img', 'aria-label': t('رمز الفاتورة') });
    img.innerHTML = svg;
    out.replaceChildren(img, resultRows([[t('الإجمالي مع الضريبة'), money(v.total)], [t('الضريبة'), money(vat)]]), h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn', icon: 'download', onclick: () => download(svg, 'invoice-qr.svg', 'image/svg+xml') }, t('تنزيل SVG'))));
  };
  const form = fields([
    { id: 'seller', type: 'text', label: t('اسم المنشأة كما في السجل الضريبي') },
    { id: 'vatNumber', type: 'text', label: t('الرقم الضريبي'), ltr: true, placeholder: '3xxxxxxxxxxxxx3' },
    { id: 'time', type: 'datetime-local', label: t('تاريخ الفاتورة ووقتها'), value: localNow() },
    { id: 'total', type: 'number', label: t('الإجمالي شامل الضريبة') },
    { id: 'rate', type: 'number', label: t('نسبة الضريبة'), value: 15, suffix: '%' },
  ], update);
  root.append(h('style', {}, '.qr { max-width: 260px; margin: 0 auto 12px; } .qr svg { display: block; width: 100%; }'),
    h('div', { class: 'split' }, form.root, out),
    h('p', { class: 'note' }, t('الرمز يغطي حقول المرحلة الأولى (الإصدار) فقط. منشآت المرحلة الثانية تحتاج إلى نظام مربوط بهيئة الزكاة والضريبة والجمارك.')));
  update(form.read());
}
