import { h, table } from '../../js/ui.js';
import { today, gregText, hijriText, WEEKDAYS } from '../../js/dates.js';
import { plural, DAY } from '../../js/format.js';
import { upcoming } from './logic.js';

export default function mount(root) {
  const list = upcoming(today());
  root.append(
    h('div', { class: 'result' }, table(['المناسبة', 'الباقي', 'اليوم', 'الميلادي', 'الهجري'],
      list.map((e) => [e.name, e.left ? plural(e.left, DAY) : 'اليوم', WEEKDAYS[e.date.getUTCDay()], gregText(e.date), hijriText(e.hijri)]))),
    h('p', { class: 'note' }, 'التواريخ حسب تقويم أم القرى. بداية رمضان والعيدين تتأكد برؤية الهلال وقد تختلف يومًا.'));
}
