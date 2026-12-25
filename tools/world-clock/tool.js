import { h, fields, table } from '../../js/ui.js';
import { CITIES, toInstant, cityTime } from './logic.js';

export default function mount(root) {
  const mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const start = CITIES.some(([z]) => z === mine) ? mine : 'Asia/Riyadh';
  const out = h('div', { class: 'result' });
  const update = (v) => {
    const date = v.mode === 'now' || !v.at ? new Date() : toInstant(v.at, v.zone);
    const base = cityTime(date, v.zone).day;
    out.replaceChildren(table(['المدينة', 'الوقت', 'اليوم', 'الفرق عن غرينتش'], CITIES.map(([z, name]) => {
      const c = cityTime(date, z);
      return [name, c.time, c.day === base ? 'نفس اليوم' : c.day > base ? 'اليوم التالي' : 'اليوم السابق', c.gmt];
    })));
  };
  const form = fields([
    { id: 'mode', type: 'choice', label: 'الوقت', options: [['now', 'الآن'], ['at', 'وقت محدد']] },
    { id: 'zone', type: 'select', label: 'مدينتك', options: CITIES, value: start },
    { id: 'at', type: 'datetime-local', label: 'التاريخ والوقت في مدينتك', when: (v) => v.mode === 'at' },
  ], update);
  root.append(form.root, out);
  update(form.read());
  setInterval(() => { const v = form.read(); if (v.mode === 'now') update(v); }, 15000);
}
