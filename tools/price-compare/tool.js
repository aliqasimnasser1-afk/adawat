import { h, message, resultRows } from '../../js/ui.js';
import { rowList } from '../../js/rows.js';
import { money, fmt } from '../../js/format.js';
import { comparePrices } from './logic.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (rows) => {
    const items = rows.map((r, i) => ({ ...r, name: r.name.trim() || `المنتج ${i + 1}` })).filter((r) => r.price != null && r.size != null);
    if (items.some((r) => !(r.price > 0 && r.size > 0 && r.qty > 0))) return out.replaceChildren(message('السعر والكمية يجب أن تكون أرقامًا أكبر من صفر.', 'error'));
    if (items.length < 2) return out.replaceChildren(message('اكتب سعر منتجين وكميتهما وتظهر المقارنة هنا.'));
    const r = comparePrices(items);
    if (r.error) return out.replaceChildren(message(r.error, 'error'));
    out.replaceChildren(resultRows([
      ['الأوفر', r.list[0].name, { main: true }],
      ...r.list.map((x) => [`${x.name} ${r.per}`, money(x.unitPrice)]),
      ['توفيرك مقارنة بالأغلى', `${fmt(r.saving, 1)}%`]]));
  };
  const list = rowList({
    count: 2, min: 2, name: 'منتج', add: 'إضافة منتج', onChange: update,
    columns: [
      { id: 'name', type: 'text', label: 'الاسم' }, { id: 'price', type: 'number', label: 'السعر' }, { id: 'size', type: 'number', label: 'الوزن أو الحجم' },
      { id: 'unit', type: 'select', label: 'الوحدة', options: [['g', 'جرام'], ['kg', 'كيلو'], ['ml', 'مل'], ['l', 'لتر'], ['piece', 'حبة']] },
      { id: 'qty', type: 'number', label: 'عدد العبوات', value: 1 }],
  });
  root.append(list.root, out);
  update(list.read());
}
