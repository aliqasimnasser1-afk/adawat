import { h, table } from '../../js/ui.js';
import { today, gregText, hijriText, WEEKDAYS } from '../../js/dates.js';
import { plural, DAY } from '../../js/format.js';
import { upcoming } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const list = upcoming(today());
  root.append(
    h('div', { class: 'result' }, table([t('المناسبة'), t('الباقي'), t('اليوم'), t('الميلادي'), t('الهجري')],
      list.map((e) => [e.name, e.left ? plural(e.left, DAY) : t('اليوم', 'Today'), WEEKDAYS[e.date.getUTCDay()], gregText(e.date), hijriText(e.hijri)]))),
    h('p', { class: 'note' }, t('التواريخ حسب تقويم أم القرى. بداية رمضان والعيدين تتأكد برؤية الهلال وقد تختلف يومًا.')));
}
