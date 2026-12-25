import { liveImage } from '../../js/live-image.js';
import { newCanvas } from '../../js/canvas.js';
import { userError } from '../../js/ui.js';
import { extractInk } from './logic.js';
import { t } from '../../js/i18n.js';

const COLORS = { black: [16, 16, 20], blue: [22, 50, 150] };
export default (root) => liveImage(root, {
  suffix: t('شفاف'),
  png: true,
  specs: [
    { id: 'strength', type: 'range', label: t('الحساسية:'), value: 60, min: 0, max: 100, step: 5, suffix: '%' },
    { id: 'ink', type: 'choice', label: t('لون الحبر'), options: [['keep', t('كما هو')], ['black', t('أسود')], ['blue', t('أزرق')]] },
    { id: 'trim', type: 'check', label: t('قص الفراغ حول التوقيع'), value: true }],
  draw: (src, o) => {
    const c = newCanvas(src.width, src.height);
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, 0, 0);
    const img = ctx.getImageData(0, 0, c.width, c.height);
    const box = extractInk(img.data, c.width, c.height, { strength: o.strength, color: COLORS[o.ink] });
    if (!box) throw userError(t('لم نجد حبرًا واضحًا. زد الحساسية أو صوّر التوقيع في إضاءة أفضل.'));
    ctx.putImageData(img, 0, 0);
    if (!o.trim) return c;
    const pad = Math.round(Math.max(c.width, c.height) * 0.015);
    const x = Math.max(0, box.x0 - pad);
    const y = Math.max(0, box.y0 - pad);
    const out = newCanvas(Math.min(c.width, box.x1 + pad + 1) - x, Math.min(c.height, box.y1 + pad + 1) - y);
    out.getContext('2d').drawImage(c, -x, -y);
    return out;
  },
});
