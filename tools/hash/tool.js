import { h, fields, dropzone, message, resultRows } from '../../js/ui.js';
import { fileSize } from '../../js/format.js';
import { ALGOS, digest, sameHash } from './logic.js';

const MAX = 1024 ** 3;

export default function mount(root) {
  let file = null;
  let run = 0;
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = async (v) => {
    const id = ++run;
    zone.hidden = v.kind !== 'file';
    const data = v.kind === 'file' ? file : v.text;
    if (!data) return out.replaceChildren(message(v.kind === 'file' ? 'اختر ملفًا وتظهر بصمته هنا.' : 'اكتب النص وتظهر بصمته هنا.'));
    if (v.kind === 'file' && file.size > MAX) return out.replaceChildren(message('الملف أكبر من 1 جيجابايت. اختر ملفًا أصغر.', 'error'));
    if (v.kind === 'file') out.replaceChildren(message('جارٍ الحساب...'));
    let value;
    try {
      value = await digest(v.algo, v.kind === 'file' ? await file.arrayBuffer() : data);
    } catch {
      if (id === run) out.replaceChildren(message('تعذّرت قراءة الملف. اختره مرة أخرى.', 'error'));
      return;
    }
    if (id !== run) return;
    const rows = resultRows([[`${v.algo}`, value, { main: true }], ...(v.kind === 'file' ? [['الملف', file.name], ['الحجم', fileSize(file.size)]] : [])]);
    rows.querySelector('dd').classList.add('digest');
    out.replaceChildren(rows);
    if (v.expected.trim()) out.append(sameHash(v.expected, value) ? message('البصمتان متطابقتان.', 'good') : message('البصمتان مختلفتان. الملف أو النص ليس نفسه.', 'error'));
  };
  const form = fields([
    { id: 'kind', type: 'choice', label: 'المصدر', options: [['file', 'ملف'], ['text', 'نص']] },
    { id: 'algo', type: 'choice', label: 'النوع', options: ALGOS },
    { id: 'text', type: 'text', label: 'النص', wide: true, when: (v) => v.kind === 'text' },
    { id: 'expected', type: 'text', label: 'البصمة المتوقعة (اختياري)', ltr: true, wide: true, hint: 'الصقها للتأكد من التطابق.' },
  ], update);
  const zone = dropzone({ accept: '', label: 'اختر ملفًا', onFiles: ([f]) => { file = f; update(form.read()); } });
  root.append(h('style', {}, '.rows .main dd.digest { font: 600 1rem/1.7 Consolas, Menlo, monospace; text-align: left; } .message.good { font-weight: 600; color: var(--ink); }'), form.root, zone, out);
  update(form.read());
}
