import { t } from '../../js/i18n.js';
/** ترميز TLV المطلوب في رمز الفاتورة المبسطة: رقم الحقل ثم الطول ثم القيمة */
export function tlvBase64(values) {
  const bytes = values.flatMap((v, i) => {
    const b = new TextEncoder().encode(v);
    if (b.length > 255) throw new RangeError('long');
    return [i + 1, b.length, ...b];
  });
  return btoa(String.fromCharCode(...bytes));
}

export function invoiceQr({ seller, vatNumber, time, total, vat }) {
  const errors = [];
  if (!seller.trim()) errors.push(t('اكتب اسم المنشأة.'));
  if (new TextEncoder().encode(seller.trim()).length > 255) errors.push(t('اسم المنشأة طويل جدًا.'));
  if (!/^3\d{13}3$/.test(vatNumber)) errors.push(t('الرقم الضريبي 15 رقمًا، يبدأ بـ 3 وينتهي بـ 3.'));
  if (!(total > 0) || !(vat >= 0) || vat >= total) errors.push(t('تأكد من مبلغ الفاتورة والضريبة.'));
  if (errors.length) return { error: errors[0] };
  return { text: tlvBase64([seller.trim(), vatNumber, `${time.toISOString().slice(0, 19)}Z`, total.toFixed(2), vat.toFixed(2)]) };
}
