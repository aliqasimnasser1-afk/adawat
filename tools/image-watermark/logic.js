/** نقاط كتابة النص. w وh للصورة، وtw وth لمقاس النص */
export function places(w, h, tw, th, position) {
  const pad = Math.round(Math.min(w, h) * 0.03);
  if (position === 'tile') {
    const out = [];
    const stepX = tw * 1.6;
    const stepY = th * 5;
    const reach = Math.hypot(w, h) / 2; // تغطي الزوايا بعد الميلان
    let odd = 0;
    for (let y = -reach; y <= reach; y += stepY) {
      odd ^= 1;
      for (let x = -reach - (odd ? stepX / 2 : 0); x <= reach; x += stepX) out.push([x, y]);
    }
    return out;
  }
  const [v, s] = position.split('-');
  const x = s === 'left' ? pad : s === 'right' ? w - tw - pad : (w - tw) / 2;
  const y = v === 'top' ? pad : v === 'bottom' ? h - th - pad : (h - th) / 2;
  return [[x, y]];
}
