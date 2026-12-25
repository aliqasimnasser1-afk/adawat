import { h, resultRows } from '../../js/ui.js';
import { fmt, plural } from '../../js/format.js';
import { countText } from './logic.js';
import { t } from '../../js/i18n.js';

const time = (s) => (s < 60 ? t('أقل من دقيقة') : plural(Math.round(s / 60), [t('دقيقة'), t('دقيقتان'), t('دقائق', 'minutes'), t('دقيقة')]));

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const area = h('textarea', { id: 'src', rows: '8', dir: 'auto', placeholder: t('اكتب أو الصق النص هنا'), oninput: () => update() });
  const update = () => {
    const c = countText(area.value);
    out.replaceChildren(resultRows([
      [t('الكلمات'), fmt(c.words), { main: true }],
      [t('الحروف مع المسافات'), fmt(c.chars)],
      [t('الحروف بدون المسافات'), fmt(c.charsNoSpaces)],
      [t('الجمل'), fmt(c.sentences)],
      [t('الفقرات'), fmt(c.paragraphs)],
      [t('وقت القراءة'), c.words ? time(c.seconds) : '0'],
    ]));
  };
  root.append(h('div', { class: 'split' }, h('div', { class: 'field' }, h('label', { for: 'src' }, t('النص')), area), out));
  update();
}
