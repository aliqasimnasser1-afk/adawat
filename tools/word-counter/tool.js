import { h, resultRows } from '../../js/ui.js';
import { fmt, plural } from '../../js/format.js';
import { countText } from './logic.js';

const time = (s) => (s < 60 ? 'أقل من دقيقة' : plural(Math.round(s / 60), ['دقيقة', 'دقيقتان', 'دقائق', 'دقيقة']));

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const area = h('textarea', { id: 'src', rows: '14', dir: 'auto', placeholder: 'اكتب أو الصق النص هنا', oninput: () => update() });
  const update = () => {
    const c = countText(area.value);
    out.replaceChildren(resultRows([
      ['الكلمات', fmt(c.words), { main: true }],
      ['الحروف مع المسافات', fmt(c.chars)],
      ['الحروف بدون المسافات', fmt(c.charsNoSpaces)],
      ['الجمل', fmt(c.sentences)],
      ['الفقرات', fmt(c.paragraphs)],
      ['وقت القراءة', c.words ? time(c.seconds) : '0'],
    ]));
  };
  root.append(h('div', { class: 'split' }, h('div', { class: 'field' }, h('label', { for: 'src' }, 'النص'), area), out));
  update();
}
