import { h, fields, message, table, download } from '../../js/ui.js';
import { findHidden, removeHidden } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = ({ text }) => {
    const list = findHidden(text);
    if (!text) return out.replaceChildren(message(t('الصق النص وتظهر الرموز المخفية هنا.')));
    if (!list.length) return out.replaceChildren(message(t('النص نظيف، لا توجد فيه رموز مخفية.')));
    out.replaceChildren(
      table([t('الرمز'), t('الكود'), t('العدد'), t('سطر:حرف')], list.map((e) => [e.name, e.code, String(e.count), e.places.join(t('، ')) + (e.count > 5 ? '...' : '')])),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', icon: 'download', onclick: () => download(removeHidden(text), 'clean.txt', 'text/plain;charset=utf-8') }, t('تنزيل النص بدونها'))));
  };
  const form = fields([{ id: 'text', type: 'textarea', label: t('النص'), rows: 10 }], update);
  root.append(h('div', { class: 'split' }, form.root, out), h('p', { class: 'note' }, t('التطويل ومسافة Tab يظهران في الجدول ويبقيان في الملف.')));
  update(form.read());
}
