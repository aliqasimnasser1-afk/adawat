import { h, fields, dropzone, message, resultRows } from '../../js/ui.js';
import { fileSize } from '../../js/format.js';
import { ALGOS, digest, sameHash } from './logic.js';
import { t } from '../../js/i18n.js';

const MAX = 1024 ** 3;

export default function mount(root) {
  let file = null;
  let run = 0;
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = async (v) => {
    const id = ++run;
    zone.hidden = v.kind !== 'file';
    const data = v.kind === 'file' ? file : v.text;
    if (!data) return out.replaceChildren(message(v.kind === 'file' ? t('اختر ملفًا وتظهر بصمته هنا.') : t('اكتب النص وتظهر بصمته هنا.')));
    if (v.kind === 'file' && file.size > MAX) return out.replaceChildren(message(t('الملف أكبر من 1 جيجابايت. اختر ملفًا أصغر.'), 'error'));
    if (v.kind === 'file') out.replaceChildren(message(t('جارٍ الحساب...')));
    let value;
    try {
      value = await digest(v.algo, v.kind === 'file' ? await file.arrayBuffer() : data);
    } catch {
      if (id === run) out.replaceChildren(message(t('تعذّرت قراءة الملف. اختره مرة أخرى.'), 'error'));
      return;
    }
    if (id !== run) return;
    const rows = resultRows([[`${v.algo}`, value, { main: true }], ...(v.kind === 'file' ? [[t('الملف'), file.name], [t('الحجم'), fileSize(file.size)]] : [])]);
    rows.querySelector('dd').classList.add('digest');
    out.replaceChildren(rows);
    if (v.expected.trim()) out.append(sameHash(v.expected, value) ? message(t('البصمتان متطابقتان.'), 'good') : message(t('البصمتان مختلفتان. الملف أو النص ليس نفسه.'), 'error'));
  };
  const form = fields([
    { id: 'kind', type: 'choice', label: t('المصدر'), options: [['file', t('ملف', 'File')], ['text', t('نص')]] },
    { id: 'algo', type: 'choice', label: t('النوع'), options: ALGOS },
    { id: 'text', type: 'text', label: t('النص'), wide: true, when: (v) => v.kind === 'text' },
    { id: 'expected', type: 'text', label: t('البصمة المتوقعة (اختياري)'), ltr: true, wide: true, hint: t('الصقها للتأكد من التطابق.') },
  ], update);
  const zone = dropzone({ accept: '', label: t('اختر ملفًا'), onFiles: ([f]) => { file = f; update(form.read()); } });
  root.append(h('style', {}, '.rows .main dd.digest { font: 600 1rem/1.7 Consolas, Menlo, monospace; text-align: left; } .message.good { font-weight: 600; color: var(--ink); }'), form.root, zone, out);
  update(form.read());
}
