import { liveImage } from '../../js/live-image.js';
import { newCanvas } from '../../js/canvas.js';
import { places } from './logic.js';
import { t } from '../../js/i18n.js';

const FONT = '"Readex Pro", Tahoma, sans-serif';
export default (root) => liveImage(root, {
  suffix: t('بعلامة'),
  specs: [
    { id: 'text', type: 'text', label: t('النص'), value: t('اسمك هنا') },
    { id: 'position', type: 'select', label: t('المكان'), options: [['bottom-right', t('أسفل اليمين')], ['bottom-left', t('أسفل اليسار')], ['bottom-center', t('أسفل الوسط')], ['top-right', t('أعلى اليمين')], ['top-left', t('أعلى اليسار')], ['middle-center', t('في الوسط')], ['tile', t('مكرر على كل الصورة')]] },
    { id: 'color', type: 'color', label: t('اللون'), value: '#ffffff' },
    { id: 'size', type: 'range', label: t('حجم الخط:'), value: 5, min: 2, max: 20, suffix: '%' },
    { id: 'opacity', type: 'range', label: t('الوضوح:'), value: 70, min: 10, max: 100, step: 5, suffix: '%' }],
  draw: (src, o) => {
    const c = newCanvas(src.width, src.height);
    const ctx = c.getContext('2d');
    ctx.drawImage(src, 0, 0);
    const text = o.text.trim();
    if (!text) return c;
    const size = Math.max(8, (Math.min(c.width, c.height) * o.size) / 100);
    ctx.font = `600 ${size}px ${FONT}`;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.globalAlpha = o.opacity / 100;
    ctx.fillStyle = o.color;
    ctx.shadowColor = 'rgb(0 0 0 / .45)';
    ctx.shadowBlur = size * 0.12;
    if (o.position === 'tile') { ctx.translate(c.width / 2, c.height / 2); ctx.rotate(-Math.PI / 6); }
    for (const [x, y] of places(c.width, c.height, ctx.measureText(text).width, size * 1.3, o.position)) ctx.fillText(text, x, y);
    return c;
  },
});
