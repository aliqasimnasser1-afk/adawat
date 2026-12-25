import qrcode from '../../vendor/qrcode.js';

qrcode.stringToBytes = (s) => [...new TextEncoder().encode(s)];

const escapeWifi = (s) => s.replace(/[\\;,:"]/g, (c) => `\\${c}`);
export const wifiText = ({ ssid, pass, security, hidden }) => `WIFI:T:${security};S:${escapeWifi(ssid)};${security === 'nopass' ? '' : `P:${escapeWifi(pass)};`}${hidden ? 'H:true;' : ''};`;

/** يرجع مصفوفة المربعات أو null إذا كان النص أطول من سعة الرمز */
export function matrix(text, level = 'M') {
  try {
    const q = qrcode(0, level);
    q.addData(text, 'Byte');
    q.make();
    const n = q.getModuleCount();
    return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c)));
  } catch {
    return null;
  }
}

export function toSvg(m, dark = '#000000', quiet = 4) {
  const size = m.length + quiet * 2;
  const path = m.flatMap((row, r) => row.map((on, c) => (on ? `M${c + quiet} ${r + quiet}h1v1h-1z` : ''))).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${path}" fill="${dark}"/></svg>`;
}
