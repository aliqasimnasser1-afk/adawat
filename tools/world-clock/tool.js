import { h, fields, table } from '../../js/ui.js';
import { CITIES, toInstant, cityTime } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const start = CITIES.some(([z]) => z === mine) ? mine : 'Asia/Riyadh';
  const out = h('div', { class: 'result' });
  const update = (v) => {
    const date = v.mode === 'now' || !v.at ? new Date() : toInstant(v.at, v.zone);
    const base = cityTime(date, v.zone).day;
    out.replaceChildren(table([t('المدينة'), t('الوقت'), t('اليوم'), t('الفرق عن غرينتش')], CITIES.map(([z, name]) => {
      const c = cityTime(date, z);
      return [name, c.time, c.day === base ? t('نفس اليوم') : c.day > base ? t('اليوم التالي') : t('اليوم السابق'), c.gmt];
    })));
  };
  const form = fields([
    { id: 'mode', type: 'choice', label: t('الوقت'), options: [['now', t('الآن')], ['at', t('وقت محدد')]] },
    { id: 'zone', type: 'select', label: t('مدينتك'), options: CITIES, value: start, wide: true },
    { id: 'at', type: 'datetime-local', label: t('التاريخ والوقت في مدينتك'), when: (v) => v.mode === 'at' },
  ], update);
  root.append(form.root, out);
  update(form.read());
  setInterval(() => { const v = form.read(); if (v.mode === 'now') update(v); }, 15000);
}
