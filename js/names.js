import { t } from './i18n.js';
export const baseName = (name) => name.replace(/\.[^.]+$/, '') || t('ملف');
export const rename = (name, suffix, ext) => `${baseName(name)}${suffix ? `-${suffix}` : ''}.${ext}`;

/** يمنع تكرار الاسم داخل نفس الدفعة */
export function uniqueNames(names) {
  const seen = new Map();
  return names.map((n) => {
    const k = seen.get(n) || 0;
    seen.set(n, k + 1);
    return k ? n.replace(/(\.[^.]+)$/, `-${k + 1}$1`) : n;
  });
}
