// دوال مشتركة لقراءة الأرقام وعرضها ومقارنة النصوص العربية
import { t, isEn } from './i18n.js';

const DIGITS = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9, '۰': 0, '۱': 1, '۲': 2, '۳': 3, '۴': 4, '۵': 5, '۶': 6, '۷': 7, '۸': 8, '۹': 9 };

/** يقرأ الرقم سواء كُتب 1,250.5 أو ١٬٢٥٠٫٥. يرجع null للفارغ وNaN لغير الرقم. */
export function toNumber(value) {
  const s = String(value ?? '').replace(/[٠-٩۰-۹]/g, (d) => DIGITS[d]).replace(/٫/g, '.').replace(/[٬,\s]/g, '').replace(/−/g, '-');
  if (!s) return null;
  return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
}

export const fmt = (n, max = 2, min = 0) => new Intl.NumberFormat('en-US', { maximumFractionDigits: max, minimumFractionDigits: min }).format(n);

export const money = (n) => fmt(n, 2, 2);

export function round(n, digits = 2) {
  const sign = n < 0 ? -1 : 1;
  const [m, e = 0] = String(Math.abs(n)).split('e');
  return sign * Number(`${Math.round(Number(`${m}e${Number(e) + digits}`))}e-${digits}`);
}

export function fileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let n = bytes / 1024;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  return `${fmt(n, n < 10 ? 1 : 0)} ${units[i]}`;
}

/** صيغة العدد مع المعدود: يوم واحد، يومان، 3 أيام، 11 يومًا */
export function plural(n, [one, two, few, many]) {
  if (isEn) return `${fmt(n)} ${n === 1 ? one : few}`;
  if (n === 1) return `${one} واحد${one.endsWith('ة') ? 'ة' : ''}`;
  if (n === 2) return two;
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${fmt(n)} ${few}`;
  if (r >= 11) return `${fmt(n)} ${many}`;
  return `${fmt(n)} ${one}`;
}
export const DAY = [t('يوم'), t('يومان'), t('أيام'), t('يومًا')];
export const WEEK = [t('أسبوع'), t('أسبوعان'), t('أسابيع'), t('أسبوعًا')];
export const MONTH = [t('شهر'), t('شهران'), t('أشهر'), t('شهرًا')];
export const YEAR = [t('سنة'), t('سنتان'), t('سنوات'), t('سنة')];

/** يوحّد أشكال الحروف عشان البحث يلقى «احمد» و«أحمد» */
export const normalize = (s) => s.toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
