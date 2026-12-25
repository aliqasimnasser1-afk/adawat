import { t } from '../../js/i18n.js';
export const CITIES = [
  ['Asia/Riyadh', t('الرياض ومكة والمدينة')], ['Asia/Dubai', t('دبي وأبوظبي ومسقط')], ['Asia/Kuwait', t('الكويت')], ['Asia/Qatar', t('الدوحة والمنامة')], ['Africa/Cairo', t('القاهرة')], ['Asia/Amman', t('عمّان')], ['Asia/Beirut', t('بيروت')], ['Asia/Baghdad', t('بغداد')],
  ['Africa/Casablanca', t('الدار البيضاء')], ['Africa/Algiers', t('الجزائر')], ['Europe/Istanbul', t('إسطنبول')], ['Europe/London', t('لندن')], ['Europe/Paris', t('باريس وبرلين ومدريد')], ['Europe/Moscow', t('موسكو')], ['Asia/Karachi', t('كراتشي')], ['Asia/Kolkata', t('دلهي ومومباي')],
  ['Asia/Dhaka', t('دكا')], ['Asia/Jakarta', t('جاكرتا')], ['Asia/Kuala_Lumpur', t('كوالالمبور')], ['Asia/Shanghai', t('بكين وشنغهاي')], ['Asia/Tokyo', t('طوكيو')], ['Australia/Sydney', t('سيدني')], ['America/New_York', t('نيويورك وواشنطن')], ['America/Chicago', t('شيكاغو')], ['America/Los_Angeles', t('لوس أنجلوس')], ['America/Sao_Paulo', t('ساو باولو')],
];
const parts = (date, zone) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(date).map((p) => [p.type, Number(p.value)]));
const asUtc = (p) => Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);

/** فرق المنطقة عن غرينتش بالدقائق في لحظة معينة */
export const offset = (date, zone) => Math.round((asUtc(parts(date, zone)) - Math.floor(date.getTime() / 60000) * 60000) / 60000);

/** يحوّل وقتًا محليًا «2026-01-01T09:00» في مدينة إلى لحظة عالمية */
export function toInstant(local, zone) {
  const wall = Date.parse(`${local}:00Z`);
  let t = wall - offset(new Date(wall), zone) * 60000;
  t = wall - offset(new Date(t), zone) * 60000; // مرة ثانية قرب تغيير التوقيت الصيفي
  return new Date(t);
}
export function cityTime(date, zone) {
  const p = parts(date, zone);
  const h12 = p.hour % 12 || 12;
  const o = offset(date, zone);
  const a = Math.abs(o);
  return { time: `${h12}:${String(p.minute).padStart(2, '0')} ${p.hour < 12 ? t('ص') : t('م')}`, day: Date.UTC(p.year, p.month - 1, p.day) / 86400000, gmt: `GMT${o < 0 ? '-' : '+'}${Math.floor(a / 60)}${a % 60 ? `:${String(a % 60).padStart(2, '0')}` : ''}` };
}
