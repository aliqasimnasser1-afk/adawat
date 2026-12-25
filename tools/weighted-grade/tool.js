import { h, fields, message, resultRows } from '../../js/ui.js';
import { rowList } from '../../js/rows.js';
import { fmt } from '../../js/format.js';
import { weighted, needed } from './logic.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = () => {
    const { target } = form.read();
    const rows = list.read().filter((r) => r.score != null && r.weight != null);
    if (rows.some((r) => !(r.score >= 0 && r.max > 0 && r.weight > 0))) return out.replaceChildren(message('اكتب الدرجات والأوزان بأرقام صحيحة.', 'error'));
    if (!rows.length) return out.replaceChildren(message('اكتب درجاتك وتظهر النسبة هنا.'));
    const r = weighted(rows);
    if (r.weight > 100.0001) return out.replaceChildren(message(`مجموع الأوزان ${fmt(r.weight)}%، ويجب ألا يزيد عن 100%.`, 'error'));
    const n = target > 0 ? needed(rows, target) : null;
    out.replaceChildren(resultRows([
      ['النسبة الموزونة', `${fmt(r.percent, 3)}%`, { main: true }], ['مجموع الأوزان', `${fmt(r.weight)}%`], r.weight < 100 && ['ما جمعته من 100', fmt(r.sum, 3)],
      n != null && ['المطلوب في الباقي لتصل إلى الهدف', n <= 0 ? 'وصلت إلى الهدف' : n > 100 ? `${fmt(n, 1)}%، أعلى من الممكن` : `${fmt(n, 1)}%`]].filter(Boolean)));
  };
  const form = fields([{ id: 'target', type: 'number', label: 'النسبة التي تهدف لها (اختياري)' }], update);
  const list = rowList({ count: 3, name: 'درجة', add: 'إضافة درجة', onChange: update,
    values: [{ name: 'الثانوية', weight: 30 }, { name: 'القدرات', weight: 30 }, { name: 'التحصيلي', weight: 40 }],
    columns: [{ id: 'name', type: 'text', label: 'الاسم' }, { id: 'score', type: 'number', label: 'درجتك' }, { id: 'max', type: 'number', label: 'من', value: 100 }, { id: 'weight', type: 'number', label: 'الوزن', suffix: '%' }] });
  root.append(list.root, form.root, out, h('p', { class: 'note' }, 'الأوزان المكتوبة مثال. عدّلها حسب شروط الجامعة والتخصص.'));
  update();
}
