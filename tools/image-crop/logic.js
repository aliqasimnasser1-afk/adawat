import { t } from '../../js/i18n.js';
export const RATIOS = [['free', t('حر')], ['1:1', t('مربع 1:1')], ['4:5', t('منشور 4:5')], ['9:16', t('ستوري 9:16')], ['16:9', t('عرضي 16:9')]];
export const parseRatio = (s) => { if (s === 'free') return null; const [a, b] = s.split(':').map(Number); return a / b; };

/** أكبر مستطيل بهذه النسبة في وسط الصورة */
export function centered(w, h, ratio) {
  if (!ratio) return { x: 0, y: 0, w, h };
  const cw = Math.min(w, h * ratio);
  const ch = cw / ratio;
  return { x: (w - cw) / 2, y: (h - ch) / 2, w: cw, h: ch };
}

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

export const moveBox = (box, dx, dy, W, H) => ({ ...box, x: clamp(box.x + dx, 0, W - box.w), y: clamp(box.y + dy, 0, H - box.h) });

/** يسحب زاوية (مثل se) مع تثبيت الزاوية المقابلة */
export function resizeBox(box, corner, px, py, W, H, ratio, min = 16) {
  const west = corner.includes('w');
  const north = corner.includes('n');
  const ax = west ? box.x + box.w : box.x;
  const ay = north ? box.y + box.h : box.y;
  const maxW = west ? ax : W - ax;
  const maxH = north ? ay : H - ay;
  let w = clamp(west ? ax - px : px - ax, Math.min(min, maxW), maxW);
  let h = clamp(north ? ay - py : py - ay, Math.min(min, maxH), maxH);
  if (ratio) {
    w = Math.min(Math.max(w, h * ratio), maxW, maxH * ratio);
    h = w / ratio;
  }
  return { x: west ? ax - w : ax, y: north ? ay - h : ay, w, h };
}

export function toPixels(box, W, H) {
  const x = Math.round(box.x);
  const y = Math.round(box.y);
  return { x, y, w: clamp(Math.round(box.w), 1, W - x), h: clamp(Math.round(box.h), 1, H - y) };
}
