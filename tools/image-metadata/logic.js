import { t } from '../../js/i18n.js';
const ascii = (b, from, len) => String.fromCharCode(...b.subarray(from, from + len));

/** يقرأ وسوم EXIF المهمة من كتلة TIFF */
export function readTiff(b) {
  const le = ascii(b, 0, 2) === 'II';
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const u16 = (o) => v.getUint16(o, le);
  const u32 = (o) => v.getUint32(o, le);
  const ifd = (at) => {
    const tags = new Map();
    if (!at || at + 2 > b.length) return tags;
    const n = u16(at);
    for (let i = 0; i < n; i++) {
      const e = at + 2 + i * 12;
      if (e + 12 > b.length) break;
      const [type, count] = [u16(e + 2), u32(e + 4)];
      const size = ({ 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 }[type] || 1) * count;
      const off = size <= 4 ? e + 8 : u32(e + 8);
      if (off + size > b.length) continue;
      if (type === 2) tags.set(u16(e), ascii(b, off, count).replace(/\0.*$/s, '').trim());
      else if (type === 3) tags.set(u16(e), u16(off));
      else if (type === 4) tags.set(u16(e), u32(off));
      else if (type === 5) tags.set(u16(e), Array.from({ length: Math.min(count, 4) }, (_, k) => u32(off + k * 8) / (u32(off + k * 8 + 4) || 1)));
      else tags.set(u16(e), true);
    }
    return tags;
  };
  const main = ifd(u32(4));
  const exif = ifd(main.get(0x8769));
  const gps = ifd(main.get(0x8825));
  const deg = (p, ref) => (Array.isArray(p) ? (p[0] + (p[1] || 0) / 60 + (p[2] || 0) / 3600) * (/[SW]/.test(ref) ? -1 : 1) : null);
  const lat = deg(gps.get(2), gps.get(1));
  const lon = deg(gps.get(4), gps.get(3));
  return { camera: [main.get(0x010F), main.get(0x0110)].filter(Boolean).join(' '), date: exif.get(0x9003) || main.get(0x0132) || '', software: main.get(0x0131) || '', author: main.get(0x013B) || '', orientation: main.get(0x0112) || 1, gps: lat == null || lon == null ? null : [lat, lon], hasGps: gps.size > 0 };
}
const orientationOnly = (o) => new Uint8Array([0xFF, 0xE1, 0, 34, 0x45, 0x78, 0x69, 0x66, 0, 0, 0x4D, 0x4D, 0, 42, 0, 0, 0, 8, 0, 1, 1, 0x12, 0, 3, 0, 0, 0, 1, 0, o, 0, 0, 0, 0, 0, 0]);

function join(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

function jpeg(b) {
  const keep = [b.subarray(0, 2)];
  const found = [];
  let info = {};
  let i = 2;
  while (i < b.length - 1) {
    if (b[i] !== 0xFF) return null;
    const m = b[i + 1];
    if (m === 0xFF) { i++; continue; }
    if (m === 0xD9) { keep.push(b.subarray(i, i + 2)); if (b.length > i + 2) found.push(t('بيانات بعد نهاية الصورة')); break; } // مثل فيديو الصور الحية
    const end = i + 2 + ((b[i + 2] << 8) | b[i + 3]);
    if (end > b.length) return null;
    const seg = b.subarray(i, end);
    const name = ascii(b, i + 4, Math.min(12, end - i - 4));
    const drop = m === 0xFE || (m >= 0xE1 && m <= 0xEF && m !== 0xEE && !(m === 0xE2 && name.startsWith('ICC_PROFILE')));
    if (drop) {
      if (m === 0xE1 && name.startsWith('Exif')) { found.push('EXIF'); try { info = readTiff(b.slice(i + 10, end)); } catch { info = {}; } } else found.push(m === 0xE1 ? 'XMP' : m === 0xFE ? t('تعليق') : m === 0xED ? 'IPTC' : `APP${m - 0xE0}`);
    } else keep.push(seg);
    i = end;
    if (m === 0xDA) { // بيانات الصورة نفسها حتى العلامة التالية
      const from = i;
      while (i < b.length - 1 && !(b[i] === 0xFF && b[i + 1] !== 0 && !(b[i + 1] >= 0xD0 && b[i + 1] <= 0xD7))) i++;
      if (i >= b.length - 1) i = b.length;
      keep.push(b.subarray(from, i));
    }
  }
  if (info.orientation > 1) keep.splice(1, 0, orientationOnly(info.orientation)); // حتى لا تنقلب الصورة
  return { found: [...new Set(found)], info, clean: join(keep) };
}

function png(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const keep = [b.subarray(0, 8)];
  const found = [];
  let info = {};
  for (let i = 8; i + 12 <= b.length;) {
    const end = i + 12 + v.getUint32(i);
    if (end > b.length) return null;
    const type = ascii(b, i + 4, 4);
    if (['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME'].includes(type)) {
      found.push(type === 'eXIf' ? 'EXIF' : type === 'tIME' ? t('وقت التعديل') : t('نصوص مرفقة'));
      if (type === 'eXIf') try { info = readTiff(b.slice(i + 8, end - 4)); } catch { info = {}; }
    } else keep.push(b.subarray(i, end));
    i = end;
    if (type === 'IEND') break;
  }
  return { found: [...new Set(found)], info, clean: join(keep) };
}

/** يرجع { found, info, clean } بدون إعادة ضغط، أو null إذا كانت الصيغة غير مدعومة */
export function inspect(b) {
  if (b[0] === 0xFF && b[1] === 0xD8) return jpeg(b);
  if (ascii(b, 0, 8) === '\x89PNG\r\n\x1a\n') return png(b);
  return null;
}
