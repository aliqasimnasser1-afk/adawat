// كل الحسابات بتوقيت UTC عشان ما يتغير اليوم حسب المنطقة الزمنية
import { t } from './i18n.js';
export const DAY_MS = 86400000;
export const utc = (y, m, d) => { const t = new Date(0); t.setUTCFullYear(y, m - 1, d); return t; };
export const parseISO = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  if (!m) return null;
  const d = utc(+m[1], +m[2], +m[3]);
  return d.getUTCDate() === +m[3] && d.getUTCMonth() === +m[2] - 1 ? d : null;
};
export const toISO = (d) => d.toISOString().slice(0, 10);
export const today = () => { const n = new Date(); return utc(n.getFullYear(), n.getMonth() + 1, n.getDate()); };
export const daysBetween = (a, b) => Math.round((b - a) / DAY_MS);

const daysInMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const addMonths = (d, n) => {
  const total = d.getUTCFullYear() * 12 + d.getUTCMonth() + n;
  const y = Math.floor(total / 12);
  const m = total - y * 12 + 1;
  return utc(y, m, Math.min(d.getUTCDate(), daysInMonth(y, m)));
};

/** الفرق بالسنوات والأشهر والأيام (a قبل b) */
export function diffYMD(a, b) {
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  if (addMonths(a, months) > b) months--;
  return { years: Math.floor(months / 12), months: months % 12, days: daysBetween(addMonths(a, months), b) };
}

const HIJRI = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
export const HIJRI_MONTHS = [t('محرم'), t('صفر'), t('ربيع الأول'), t('ربيع الآخر'), t('جمادى الأولى'), t('جمادى الآخرة'), t('رجب'), t('شعبان'), t('رمضان'), t('شوال'), t('ذو القعدة'), t('ذو الحجة')];
export const GREG_MONTHS = [t('يناير'), t('فبراير'), t('مارس'), t('أبريل'), t('مايو'), t('يونيو'), t('يوليو'), t('أغسطس'), t('سبتمبر'), t('أكتوبر'), t('نوفمبر'), t('ديسمبر')];
export const WEEKDAYS = [t('الأحد'), t('الاثنين'), t('الثلاثاء'), t('الأربعاء'), t('الخميس'), t('الجمعة'), t('السبت')];

export function toHijri(date) {
  const p = Object.fromEntries(HIJRI.formatToParts(date).map((x) => [x.type, x.value]));
  return { y: parseInt(p.year, 10), m: parseInt(p.month, 10), d: parseInt(p.day, 10) };
}
/** يرجع null إذا كان اليوم غير موجود، مثل 30 في شهر من 29 يومًا */
export function fromHijri(y, m, d) {
  const guess = Math.round((y - 1) * 354.36708 + (m - 1) * 29.530589 + d) - 492149 + 1;
  for (let i = -4; i <= 4; i++) {
    const t = new Date((guess + i) * DAY_MS);
    const h = toHijri(t);
    if (h.y === y && h.m === m && h.d === d) return t;
  }
  return null;
}
export const hijriText = ({ y, m, d }) => t`${d} ${HIJRI_MONTHS[m - 1]} ${y} هـ`;
export const gregText = (d) => t`${d.getUTCDate()} ${GREG_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} م`;
