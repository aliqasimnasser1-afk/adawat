import { calculator } from '../../js/ui.js';
import { parseISO, toISO, today, gregText, hijriText, toHijri, WEEKDAYS } from '../../js/dates.js';
import { plural, DAY } from '../../js/format.js';
import { dateInfo } from './logic.js';
import { t } from '../../js/i18n.js';

export default (root) => calculator(root, {
  specs: [{ id: 'date', type: 'date', label: t('التاريخ'), value: toISO(today()) }],
  compute: ({ date }) => {
    const d = parseISO(date);
    if (!d || d.getUTCFullYear() < 1900 || d.getUTCFullYear() > 2077) return { error: t('اختر تاريخًا بين 1900 و2077.') };
    const i = dateInfo(d);
    return { rows: [[t('اليوم'), WEEKDAYS[i.weekday], { main: true }], [t('الميلادي'), gregText(d)], [t('الهجري'), hijriText(toHijri(d))], [t('رقم الأسبوع (ISO)'), i.week], [t('اليوم في السنة'), i.dayOfYear], [t('الباقي من السنة'), i.left ? plural(i.left, DAY) : t('هذا آخر يوم')], [t('الربع'), i.quarter], [t('سنة كبيسة'), i.leap ? t('نعم') : t('لا')]] };
  },
});
