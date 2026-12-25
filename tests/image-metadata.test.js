import test from 'node:test';
import assert from 'node:assert/strict';
import { inspect } from '../tools/image-metadata/logic.js';

const str = (s) => [...s].map((c) => c.charCodeAt(0));
const seg = (m, body) => [0xFF, m, (body.length + 2) >> 8, (body.length + 2) & 255, ...body];
const u32 = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const entry = (tag, type, count, val) => [tag >> 8, tag & 255, 0, type, ...u32(count), ...val];
// TIFF فيه: الشركة، الاتجاه 6، وموقع 24.5 شمالًا و39.5 شرقًا
function tiff() {
  const gpsAt = 8 + 2 + 3 * 12 + 4;
  const dataAt = gpsAt + 2 + 4 * 12 + 4;
  const rat = (a, b) => [...u32(a), ...u32(b)];
  return [...str('MM'), 0, 42, ...u32(8), 0, 3, ...entry(0x010F, 2, 4, str('Cam\0')), ...entry(0x0112, 3, 1, [0, 6, 0, 0]), ...entry(0x8825, 4, 1, u32(gpsAt)), ...u32(0),
    0, 4, ...entry(1, 2, 2, str('N\0\0\0')), ...entry(2, 5, 3, u32(dataAt)), ...entry(3, 2, 2, str('E\0\0\0')), ...entry(4, 5, 3, u32(dataAt + 24)), ...u32(0),
    ...rat(24, 1), ...rat(30, 1), ...rat(0, 1), ...rat(39, 1), ...rat(30, 1), ...rat(0, 1)];
}
const scan = [...seg(0xDA, [1, 1, 0, 0, 63, 0]), 1, 2, 0xFF, 0, 3, 0xFF, 0xD0, 4];
const photo = new Uint8Array([0xFF, 0xD8, ...seg(0xE0, str('JFIF\0')), ...seg(0xE1, [...str('Exif\0\0'), ...tiff()]), ...seg(0xE2, str('ICC_PROFILE\0x')), ...seg(0xFE, str('note')), ...scan, 0xFF, 0xD9, ...str('VIDEO')]);

test('يقرأ الموقع والجهاز', () => {
  const r = inspect(photo);
  assert.equal(r.info.camera, 'Cam');
  assert.deepEqual(r.info.gps, [24.5, 39.5]);
  assert.deepEqual(r.found, ['EXIF', 'تعليق', 'بيانات بعد نهاية الصورة']);
});
test('الملف النظيف يحتفظ بالصورة والألوان والاتجاه فقط', () => {
  const r = inspect(photo);
  const again = inspect(r.clean);
  assert.deepEqual([again.info.orientation, again.info.gps, again.info.camera], [6, null, '']);
  const text = String.fromCharCode(...r.clean);
  assert.ok(text.includes('ICC_PROFILE') && !text.includes('VIDEO') && !text.includes('Cam') && !text.includes('note'));
  assert.ok(text.includes(String.fromCharCode(...scan)));
});
test('PNG وصيغة غير مدعومة', () => {
  const chunk = (t, d) => [...u32(d.length), ...str(t), ...d, 0, 0, 0, 0];
  const r = inspect(new Uint8Array([...str('\x89PNG\r\n\x1a\n'), ...chunk('IHDR', [1]), ...chunk('tEXt', str('Author\0x')), ...chunk('IEND', [])]));
  assert.deepEqual(r.found, ['نصوص مرفقة']);
  assert.ok(!String.fromCharCode(...r.clean).includes('Author'));
  assert.equal(inspect(new Uint8Array(20)), null);
});
