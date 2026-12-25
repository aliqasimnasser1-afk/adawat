import { h, fields, message, resultRows } from '../../js/ui.js';
import { rowList } from '../../js/rows.js';
import { fmt } from '../../js/format.js';
import { weighted, needed } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = () => {
    const { target } = form.read();
    const rows = list.read().filter((r) => r.score != null && r.weight != null);
    if (rows.some((r) => !(r.score >= 0 && r.max > 0 && r.weight > 0))) return out.replaceChildren(message(t('اكتب الدرجات والأوزان بأرقام صحيحة.'), 'error'));
    if (!rows.length) return out.replaceChildren(message(t('اكتب درجاتك وتظهر النسبة هنا.')));
    const r = weighted(rows);
    if (r.weight > 100.0001) return out.replaceChildren(message(t`مجموع الأوزان ${fmt(r.weight)}%، ويجب ألا يزيد عن 100%.`, 'error'));
    const n = target > 0 ? needed(rows, target) : null;
    out.replaceChildren(resultRows([
      [t('النسبة الموزونة'), `${fmt(r.percent, 3)}%`, { main: true }], [t('مجموع الأوزان'), `${fmt(r.weight)}%`], r.weight < 100 && [t('ما جمعته من 100'), fmt(r.sum, 3)],
      n != null && [t('المطلوب في الباقي لتصل إلى الهدف'), n <= 0 ? t('وصلت إلى الهدف') : n > 100 ? t`${fmt(n, 1)}%، أعلى من الممكن` : `${fmt(n, 1)}%`]].filter(Boolean)));
  };
  const form = fields([{ id: 'target', type: 'number', label: t('النسبة التي تهدف لها (اختياري)') }], update);
  const list = rowList({ count: 3, name: t('درجة'), add: t('إضافة درجة'), onChange: update,
    values: [{ name: t('الثانوية'), weight: 30 }, { name: t('القدرات'), weight: 30 }, { name: t('التحصيلي'), weight: 40 }],
    columns: [{ id: 'name', type: 'text', label: t('الاسم') }, { id: 'score', type: 'number', label: t('درجتك') }, { id: 'max', type: 'number', label: t('من', 'Out of'), value: 100 }, { id: 'weight', type: 'number', label: t('الوزن'), suffix: '%' }] });
  root.append(list.root, form.root, out, h('p', { class: 'note' }, t('الأوزان المكتوبة مثال. عدّلها حسب شروط الجامعة والتخصص.')));
  update();
}
