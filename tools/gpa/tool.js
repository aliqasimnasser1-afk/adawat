import { h, fields, message, resultRows } from '../../js/ui.js';
import { rowList } from '../../js/rows.js';
import { fmt, money } from '../../js/format.js';
import { gpa, rating, GRADES } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = () => {
    const o = form.read();
    const scale = Number(o.scale);
    const courses = list.read().filter((c) => c.hours != null);
    if (courses.some((c) => !(c.hours > 0 && c.hours <= 30))) return out.replaceChildren(message(t('اكتب عدد ساعات صحيحًا لكل مادة.'), 'error'));
    const old = { gpa: o.oldGpa ?? 0, hours: o.oldHours ?? 0 };
    if (!(old.gpa >= 0 && old.gpa <= scale && old.hours >= 0)) return out.replaceChildren(message(t`المعدل السابق يجب أن يكون بين 0 و${scale}.`, 'error'));
    if (!courses.length) return out.replaceChildren(message(t('اكتب ساعات المواد وتقديراتها ويظهر المعدل هنا.')));
    const r = gpa(courses, scale, old);
    out.replaceChildren(resultRows([
      [t('المعدل الفصلي'), money(r.term), { main: true }], [t('التقدير'), rating(r.term, scale)],
      old.hours > 0 && [t('المعدل التراكمي'), money(r.total)], [t('ساعات الفصل'), fmt(r.hours)], [t('مجموع النقاط'), fmt(r.sum)],
      old.hours > 0 && [t('كل الساعات'), fmt(r.all)]].filter(Boolean)));
  };
  const form = fields([
    { id: 'scale', type: 'choice', label: t('نظام المعدل'), options: [['5', t('من 5')], ['4', t('من 4')]] },
    { id: 'oldGpa', type: 'number', label: t('المعدل التراكمي السابق (اختياري)') }, { id: 'oldHours', type: 'number', label: t('الساعات السابقة (اختياري)') }], update);
  const list = rowList({ count: 5, name: t('مادة'), add: t('إضافة مادة'), onChange: update,
    columns: [{ id: 'name', type: 'text', label: t('المادة') }, { id: 'hours', type: 'number', label: t('الساعات') }, { id: 'grade', type: 'select', label: t('التقدير'), options: GRADES.map((g) => [g, g]) }] });
  root.append(form.root, list.root, out, h('p', { class: 'note' }, t('النقاط حسب النظام الشائع في الجامعات السعودية. راجع لائحة جامعتك إذا كانت مختلفة.')));
  update();
}
