import { h } from '../../js/ui.js';
import { today, toHijri, HIJRI_MONTHS, GREG_MONTHS, WEEKDAYS } from '../../js/dates.js';
import { hijriMonth, shiftMonth } from './logic.js';
import { t } from '../../js/i18n.js';

const FIRST = 1356;
const LAST = 1499;

export default function mount(root) {
  const now = today();
  let cur = toHijri(now);
  const title = h('h2', { 'aria-live': 'polite' });
  const sub = h('p', { class: 'note' });
  const grid = h('div', { class: 'month' });
  const go = (next) => { if (next.y >= FIRST && next.y <= LAST) { cur = next; draw(); } };
  const draw = () => {
    const { offset, days } = hijriMonth(cur);
    title.textContent = t`${HIJRI_MONTHS[cur.m - 1]} ${cur.y} هـ`;
    const names = [...new Set([days[0], days.at(-1)].map(({ date }) => `${GREG_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`))];
    sub.textContent = t`${names.join(' - ')}، عدد الأيام ${days.length}`;
    grid.replaceChildren(
      ...WEEKDAYS.map((w) => h('span', { class: 'wd' }, w)),
      ...days.map(({ d, date }, i) => {
        const el = h('div', { class: `day${+date === +now ? ' now' : ''}` }, h('strong', {}, String(d)), h('small', {}, `${date.getUTCDate()}/${date.getUTCMonth() + 1}`));
        if (!i) el.style.gridColumnStart = String(offset + 1);
        if (+date === +now) el.setAttribute('aria-current', 'date');
        return el;
      }));
  };
  const btn = (label, fn, name) => h('button', { type: 'button', class: 'btn ghost', icon: name, onclick: fn }, label);
  root.append(h('style', {}, `.month { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; text-align: center; }
    .month .wd { color: var(--soft); font-size: .8125rem; overflow: hidden; } .day { background: var(--page); border-radius: 6px; padding: 8px 2px; line-height: 1.4; }
    .day strong { display: block; font: 400 1.5rem/1.3 var(--display); } .day small { color: var(--soft); } .day.now { background: var(--pick); color: #fff; } .day.now small { color: #fff; }
    @media (max-width: 520px) { .month .wd { font-size: .625rem; } }`),
  h('div', { class: 'actions' }, btn(t('الشهر السابق'), () => go(shiftMonth(cur, -1)), 'chevron-left'), btn(t('اليوم', 'Today'), () => go(toHijri(now))), btn(t('الشهر التالي'), () => go(shiftMonth(cur, 1)), 'chevron-right')),
  h('div', {}, title, sub), grid, h('p', { class: 'note' }, t('حسب تقويم أم القرى. الرقم الصغير هو التاريخ الميلادي.')));
  draw();
}
