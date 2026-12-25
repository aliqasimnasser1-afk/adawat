import { h, message, resultRows } from '../../js/ui.js';
import { rowList } from '../../js/rows.js';
import { money, fmt } from '../../js/format.js';
import { comparePrices } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (rows) => {
    const items = rows.map((r, i) => ({ ...r, name: r.name.trim() || t`المنتج ${i + 1}` })).filter((r) => r.price != null && r.size != null);
    if (items.some((r) => !(r.price > 0 && r.size > 0 && r.qty > 0))) return out.replaceChildren(message(t('السعر والكمية يجب أن تكون أرقامًا أكبر من صفر.'), 'error'));
    if (items.length < 2) return out.replaceChildren(message(t('اكتب سعر منتجين وكميتهما وتظهر المقارنة هنا.')));
    const r = comparePrices(items);
    if (r.error) return out.replaceChildren(message(r.error, 'error'));
    out.replaceChildren(resultRows([
      [t('الأوفر'), r.list[0].name, { main: true }],
      ...r.list.map((x) => [`${x.name} ${r.per}`, money(x.unitPrice)]),
      [t('توفيرك مقارنة بالأغلى'), `${fmt(r.saving, 1)}%`]]));
  };
  const list = rowList({
    count: 2, min: 2, name: t('منتج'), add: t('إضافة منتج'), onChange: update,
    columns: [
      { id: 'name', type: 'text', label: t('الاسم') }, { id: 'price', type: 'number', label: t('السعر') }, { id: 'size', type: 'number', label: t('الوزن أو الحجم') },
      { id: 'unit', type: 'select', label: t('الوحدة'), options: [['g', t('جرام')], ['kg', t('كيلو')], ['ml', t('مل')], ['l', t('لتر')], ['piece', t('حبة')]] },
      { id: 'qty', type: 'number', label: t('عدد العبوات'), value: 1 }],
  });
  root.append(list.root, out);
  update(list.read());
}
