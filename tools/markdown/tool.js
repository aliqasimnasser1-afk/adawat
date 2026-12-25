import { h, fields, download } from '../../js/ui.js';
import { toHtml } from './logic.js';
import { t } from '../../js/i18n.js';

const SAMPLE = t('# عنوان\n\nنص فيه **كلمة مهمة** و[رابط](https://example.com).\n\n- عنصر أول\n- عنصر ثانٍ\n\n> اقتباس\n\n| الأداة | السعر |\n|---|---|\n| أدوات | مجاني |');

export default function mount(root) {
  const out = h('div', { class: 'result md', dir: 'auto' });
  let html = '';
  const update = ({ text }) => { html = toHtml(text); out.innerHTML = html; };
  const form = fields([{ id: 'text', type: 'textarea', label: 'Markdown', rows: 16, value: SAMPLE }], update);
  root.append(h('style', {}, `
    .md > * + * { margin-top: 12px; } .md h1 { font-size: 2rem; } .md h2 { font-size: 1.6rem; } .md img { max-width: 100%; }
    .md pre { overflow-x: auto; padding: 14px; background: var(--panel); border-radius: 6px; direction: ltr; text-align: left; } .md code { font-family: Consolas, Menlo, monospace; }
    .md blockquote { margin: 12px 0 0; padding-inline-start: 16px; border-inline-start: 3px solid var(--line); color: var(--soft); }
    .md table { border-collapse: collapse; } .md th, .md td { border: 1px solid var(--line); padding: 6px 12px; text-align: start; }`),
  h('div', { class: 'split' }, form.root, h('div', { class: 'field' }, h('span', {}, t('المعاينة')), out)),
  h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', icon: 'download', onclick: () => download(html, 'text.html', 'text/html;charset=utf-8') }, t('تنزيل HTML')),
    h('button', { type: 'button', class: 'btn ghost', icon: 'download', onclick: () => download(form.read().text, 'text.md', 'text/markdown;charset=utf-8') }, t('تنزيل ملف md'))));
  update(form.read());
}
