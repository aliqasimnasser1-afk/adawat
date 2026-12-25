// قائمة صفوف يضيف لها المستخدم ويحذف منها، مثل مواد المعدل أو المنتجات
import { h, fields } from './ui.js';
import { t } from './i18n.js';

/** columns نفس وصف خانات fields. onChange يستقبل مصفوفة القيم */
export function rowList({ columns, count = 3, min = 1, name = t('صف'), add = t('إضافة صف'), values = [], onChange }) {
  let next = 0;
  let rows = [];
  const list = h('div', { class: 'work-inner' });
  const read = () => rows.map((r) => Object.fromEntries(Object.entries(r.form.read()).map(([k, v]) => [k.replace(/-\d+$/, ''), v])));
  const changed = () => onChange(read());
  const addRow = (init = {}) => {
    const n = next++;
    const row = { form: fields(columns.map((c) => ({ ...c, id: `${c.id}-${n}`, value: init[c.id] ?? c.value })), changed) };
    row.root = h('div', { class: 'row', role: 'group' }, row.form.root,
      h('button', { type: 'button', class: 'btn ghost', icon: 'trash-2', onclick: () => {
        if (rows.length <= min) return;
        rows = rows.filter((r) => r !== row);
        row.root.remove();
        label();
        changed();
      } }, t('حذف')));
    rows.push(row);
    list.append(row.root);
    label();
  };
  const label = () => rows.forEach((r, i) => {
    r.root.setAttribute('aria-label', `${name} ${i + 1}`);
    r.root.querySelector('.btn').disabled = rows.length <= min;
  });
  for (let i = 0; i < Math.max(count, values.length); i++) addRow(values[i]);
  const root = h('div', { class: 'work-inner' }, list, h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn ghost', icon: 'plus', onclick: () => { addRow(); changed(); } }, add)));
  return { root, read };
}
