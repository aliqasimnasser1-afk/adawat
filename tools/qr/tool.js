import { h, fields, message, download } from '../../js/ui.js';
import { matrix, toSvg, wifiText } from './logic.js';
import { t } from '../../js/i18n.js';

const wifi = (v) => v.kind === 'wifi';
const QUIET = 4;

export default function mount(root) {
  const preview = h('div', { class: 'result', 'aria-live': 'polite' });
  let current = null;
  const png = () => {
    const { m, color } = current;
    const cell = Math.ceil(1024 / (m.length + QUIET * 2));
    const size = cell * (m.length + QUIET * 2);
    const c = h('canvas', { width: size, height: size });
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = color;
    m.forEach((row, y) => row.forEach((on, x) => on && ctx.fillRect((x + QUIET) * cell, (y + QUIET) * cell, cell, cell)));
    c.toBlob((b) => download(b, 'qr.png'), 'image/png');
  };
  const update = (v) => {
    const text = wifi(v) ? (v.ssid ? wifiText(v) : '') : v.text.trim();
    current = null;
    if (!text) return preview.replaceChildren(message(wifi(v) ? t('اكتب اسم الشبكة ويظهر الرمز هنا.') : t('اكتب الرابط أو النص ويظهر الرمز هنا.')));
    const m = matrix(text);
    if (!m) return preview.replaceChildren(message(t('النص أطول من سعة الرمز. اختصره أو استخدم رابطًا.'), 'error'));
    current = { m, color: v.color };
    const img = h('div', { class: 'qr', role: 'img', 'aria-label': t('رمز QR') });
    img.innerHTML = toSvg(m, v.color, QUIET);
    preview.replaceChildren(img, h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn', icon: 'download', onclick: png }, t('تنزيل PNG')),
      h('button', { type: 'button', class: 'btn ghost', icon: 'download', onclick: () => download(toSvg(m, v.color, QUIET), 'qr.svg', 'image/svg+xml') }, t('تنزيل SVG'))));
  };
  const form = fields([
    { id: 'kind', type: 'choice', label: t('المحتوى'), options: [['text', t('رابط أو نص')], ['wifi', t('شبكة واي فاي')]] },
    { id: 'text', type: 'text', label: t('الرابط أو النص'), placeholder: 'https://', wide: true, when: (v) => !wifi(v) },
    { id: 'ssid', type: 'text', label: t('اسم الشبكة'), when: wifi },
    { id: 'security', type: 'select', label: t('الحماية'), options: [['WPA', t('WPA أو WPA2 أو WPA3')], ['WEP', 'WEP'], ['nopass', t('بدون كلمة مرور')]], when: wifi },
    { id: 'pass', type: 'text', label: t('كلمة المرور'), ltr: true, when: (v) => wifi(v) && v.security !== 'nopass' },
    { id: 'hidden', type: 'check', label: t('الشبكة مخفية'), when: wifi },
    { id: 'color', type: 'select', label: t('لون الرمز'), options: [['#000000', t('أسود')], ['#1d3fbb', t('أزرق')], ['#0b5d3b', t('أخضر')], ['#8f1d14', t('أحمر')]] },
  ], update);
  root.append(h('style', {}, '.qr { max-width: 280px; margin: 0 auto 16px; } .qr svg { display: block; width: 100%; }'), h('div', { class: 'split' }, form.root, preview));
  update(form.read());
}
