import { toNumber, fileSize } from './format.js';

/** ينشئ عنصر HTML: h('button', { class: 'btn', onclick }, 'نص') */
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter((x) => x != null && x !== false));
  return el;
}

export async function copyText(text, button) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'تم النسخ';
  } catch {
    button.textContent = 'تعذّر النسخ، حدد النص وانسخه';
  }
  setTimeout(() => { button.textContent = label; }, 1600);
}
export const copyButton = (getText, label = 'نسخ') => h('button', { type: 'button', class: 'btn ghost', onclick: (e) => copyText(getText(), e.currentTarget) }, label);

export function download(data, name, type) {
  const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }));
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/**
 * مجموعة خانات من وصف بسيط.
 * الأنواع: number, date, time, text, textarea, password, select, choice, check, range, color
 */
export function fields(specs, onChange) {
  const els = {};
  const wraps = {};
  const read = () => Object.fromEntries(specs.map((f) => {
    const el = els[f.id];
    if (f.type === 'check') return [f.id, el.checked];
    if (f.type === 'choice') return [f.id, el.querySelector('input:checked').value];
    if (f.type === 'number' || f.type === 'range') return [f.id, toNumber(el.value)];
    return [f.id, el.value];
  }));
  const refresh = () => {
    const v = read();
    for (const f of specs) if (f.when) wraps[f.id].hidden = !f.when(v);
    return v;
  };
  const changed = () => onChange(refresh());

  const root = h('div', { class: 'fields' }, specs.map((f) => {
    const id = `f-${f.id}`;
    if (f.type === 'check') {
      els[f.id] = h('input', { type: 'checkbox', id, checked: !!f.value, onchange: changed });
      return (wraps[f.id] = h('label', { class: 'check', for: id }, els[f.id], h('span', {}, f.label)));
    }
    if (f.type === 'choice') {
      els[f.id] = h('div', { class: 'choice' }, f.options.map(([v, l], i) => h('label', {}, h('input', { type: 'radio', name: id, value: String(v), checked: f.value == null ? i === 0 : f.value === v, onchange: changed }), h('span', {}, l))));
      return (wraps[f.id] = h('fieldset', { class: 'field wide' }, h('legend', {}, f.label), els[f.id]));
    }
    if (f.type === 'textarea') {
      els[f.id] = h('textarea', { id, rows: String(f.rows || 7), dir: f.ltr ? 'ltr' : 'auto', placeholder: f.placeholder, spellcheck: 'false', oninput: changed });
      if (f.value != null) els[f.id].value = f.value;
    } else if (f.type === 'select') {
      els[f.id] = h('select', { id, onchange: changed }, f.options.map(([v, l]) => h('option', { value: String(v), selected: f.value === v }, l)));
    } else if (f.type === 'range') {
      const out = h('output', { for: id }, `${f.value}${f.suffix || ''}`);
      els[f.id] = h('input', { type: 'range', id, min: String(f.min), max: String(f.max), step: String(f.step || 1), oninput: () => { out.textContent = `${els[f.id].value}${f.suffix || ''}`; changed(); } });
      els[f.id].value = f.value;
      return (wraps[f.id] = h('div', { class: 'field wide' }, h('label', { for: id }, f.label, ' ', out), els[f.id]));
    } else {
      const num = f.type === 'number';
      els[f.id] = h('input', { type: num ? 'text' : f.type, id, inputmode: num ? 'decimal' : null, dir: num || f.ltr ? 'ltr' : null, autocomplete: 'off', placeholder: f.placeholder, oninput: changed });
      if (f.value != null) els[f.id].value = f.value;
    }
    return (wraps[f.id] = h('div', { class: `field${f.wide ? ' wide' : ''}` },
      h('label', { for: id }, f.label),
      f.suffix ? h('div', { class: 'with-suffix' }, els[f.id], h('span', {}, f.suffix)) : els[f.id],
      f.hint ? h('small', {}, f.hint) : null));
  }));
  refresh();
  return { root, read, els, set: (id, v) => { els[id].value = v; } };
}

export const message = (text, kind = 'idle') => h('p', { class: `message ${kind}` }, text);

/** صفوف النتائج: [التسمية, القيمة, { main }] */
export function resultRows(rows) {
  return h('dl', { class: 'rows' }, rows.map(([label, value, o = {}]) => h('div', { class: o.main ? 'main' : null },
    h('dt', {}, label), h('dd', {}, h('bdi', {}, String(value))),
    o.main ? copyButton(() => String(value)) : null)));
}

/** حاسبة: خانات ثم نتيجة تتحدث مباشرة. compute ترجع { rows } أو { error } أو { idle } */
export function calculator(root, { specs, compute, idle = 'اكتب القيم وتظهر النتيجة هنا.', note }) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const update = (v) => {
    const active = specs.filter((f) => !f.when || f.when(v));
    const bad = active.find((f) => f.type === 'number' && Number.isNaN(v[f.id]));
    const missing = active.some((f) => !f.optional && ['number', 'date', 'time', 'datetime-local'].includes(f.type) && (v[f.id] == null || v[f.id] === ''));
    if (bad) return out.replaceChildren(message(`اكتب رقمًا صحيحًا في خانة «${bad.label}».`, 'error'));
    if (missing) return out.replaceChildren(message(idle));
    const r = compute(v);
    out.replaceChildren(r.error ? message(r.error, 'error') : r.idle ? message(r.idle) : resultRows(r.rows));
  };
  const form = fields(specs, update);
  root.append(h('div', { class: 'split' }, form.root, out), note ? h('p', { class: 'note' }, note) : '');
  update(form.read());
  return form;
}

/** أداة نصية: نص داخل، خيارات، ونص خارج. run ترجع نصًا أو { text, info } أو { error } */
export function textTool(root, { specs = [], run, input = 'النص', output = 'النتيجة', placeholder = 'الصق النص هنا', ltr = false, fileName = 'adawat.txt' }) {
  const src = h('textarea', { id: 'src', rows: '10', placeholder, dir: ltr ? 'ltr' : 'auto', oninput: () => update(), spellcheck: 'false' });
  const dst = h('textarea', { id: 'dst', rows: '10', readonly: '', dir: ltr ? 'ltr' : 'auto' });
  const info = h('p', { class: 'message idle', 'aria-live': 'polite' });
  let form;
  const update = () => {
    const r = src.value ? run(src.value, form.read()) : '';
    const o = typeof r === 'string' ? { text: r } : r;
    dst.value = o.text || '';
    info.textContent = o.error || o.info || '';
    info.className = `message ${o.error ? 'error' : 'idle'}`;
  };
  form = fields(specs, update);
  root.append(
    specs.length ? form.root : '',
    h('div', { class: 'split' },
      h('div', { class: 'field' }, h('label', { for: 'src' }, input), src),
      h('div', { class: 'field' }, h('label', { for: 'dst' }, output), dst)),
    info,
    h('div', { class: 'actions' },
      copyButton(() => dst.value, 'نسخ النتيجة'),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => dst.value && download(dst.value, fileName, 'text/plain;charset=utf-8') }, 'تنزيل كملف'),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => { src.value = ''; update(); src.focus(); } }, 'مسح')));
  update();
  return { src, dst, update };
}

/** مولّد: خيارات ثم نص جاهز للنسخ. run ترجع نصًا أو { error } */
export function generator(root, { specs, run, output = 'النتيجة', again = 'إنشاء جديد', ltr = false, rows = 10, fileName = 'adawat.txt', note }) {
  const dst = h('textarea', { id: 'dst', rows: String(rows), readonly: '', dir: ltr ? 'ltr' : 'auto' });
  const info = h('p', { class: 'message error', 'aria-live': 'polite' });
  const update = (v) => {
    const r = run(v);
    dst.value = r.error ? '' : r;
    info.textContent = r.error || '';
  };
  const form = fields(specs, update);
  root.append(form.root, info, h('div', { class: 'field' }, h('label', { for: 'dst' }, output), dst),
    h('div', { class: 'actions' },
      again ? h('button', { type: 'button', class: 'btn', onclick: () => update(form.read()) }, again) : '',
      copyButton(() => dst.value, 'نسخ النتيجة'),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => dst.value && download(dst.value, fileName, 'text/plain;charset=utf-8') }, 'تنزيل كملف')),
    note ? h('p', { class: 'note' }, note) : '');
  update(form.read());
}

/** جدول بسيط */
export const table = (head, rows) => h('div', { class: 'scroll' }, h('table', { class: 'cells' },
  h('thead', {}, h('tr', {}, head.map((x) => h('th', { scope: 'col' }, x)))),
  h('tbody', {}, rows.map((r) => h('tr', {}, r.map((x) => h('td', {}, h('bdi', {}, x))))))));

/** منطقة اختيار الملفات بالضغط أو السحب */
export function dropzone({ accept, multiple = false, label, onFiles }) {
  const input = h('input', { type: 'file', accept, multiple, class: 'sr', onchange: () => { if (input.files.length) onFiles([...input.files]); input.value = ''; } });
  const zone = h('label', { class: 'drop' }, input, h('strong', {}, label), h('span', {}, 'اضغط للاختيار أو اسحب الملفات هنا. تبقى على جهازك ولا تُرفع.'));
  const over = (on) => (e) => { e.preventDefault(); zone.classList.toggle('over', on); };
  zone.addEventListener('dragover', over(true));
  zone.addEventListener('dragleave', over(false));
  zone.addEventListener('drop', (e) => {
    over(false)(e);
    const files = [...e.dataTransfer.files];
    if (files.length) onFiles(multiple ? files : files.slice(0, 1));
  });
  return zone;
}

/** قائمة ملفات قابلة للترتيب والحذف */
export function fileList(onChange) {
  let items = [];
  const root = h('ol', { class: 'files' });
  const draw = () => {
    root.replaceChildren(...items.map((it, i) => h('li', {},
      it.thumb ? h('img', { src: it.thumb, alt: '' }) : null,
      h('div', { class: 'file-name' }, h('bdi', {}, it.file.name), h('small', {}, it.info || fileSize(it.file.size))),
      h('div', { class: 'file-btns' },
        items.length > 1 ? [move(i, -1, 'رفع', 'M6 15l6-6 6 6'), move(i, 1, 'إنزال', 'M6 9l6 6 6-6')] : null,
        iconBtn(`حذف ${it.file.name}`, 'M6 6l12 12M18 6L6 18', () => { items.splice(i, 1); change(); })))));
  };
  const change = () => { draw(); onChange(items); };
  const move = (i, d, label, path) => iconBtn(`${label} ${items[i].file.name}`, path, () => {
    [items[i], items[i + d]] = [items[i + d], items[i]];
    change();
  }, i + d < 0 || i + d >= items.length);
  return { root, add: (list) => { items.push(...list); change(); }, clear: () => { items = []; change(); }, get items() { return items; }, draw };
}
const iconBtn = (label, path, onclick, disabled = false) => {
  const b = h('button', { type: 'button', class: 'icon', 'aria-label': label, title: label, onclick, disabled });
  b.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
  return b;
};

/** زر ينفذ عملية طويلة ويعرض حالتها وأخطاءها */
export function actionButton(label, busy, run) {
  const status = h('p', { class: 'message idle', role: 'status' });
  const btn = h('button', {
    type: 'button', class: 'btn', onclick: async () => {
      btn.disabled = true;
      btn.textContent = busy;
      status.textContent = '';
      status.className = 'message idle';
      try {
        status.textContent = (await run()) || '';
      } catch (e) {
        status.textContent = e.userMessage || 'تعذّر إكمال العملية. جرّب ملفًا آخر.';
        status.className = 'message error';
        if (!e.userMessage) console.error(e);
      } finally {
        btn.disabled = false;
        btn.textContent = label;
      }
    },
  }, label);
  return { btn, status };
}
export const userError = (text) => Object.assign(new Error(text), { userMessage: text });
