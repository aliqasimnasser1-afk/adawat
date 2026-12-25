import test from 'node:test';
import assert from 'node:assert/strict';
import { matrix, toSvg, wifiText } from '../tools/qr/logic.js';

test('مقاس الرمز وعلامات الزوايا', () => {
  const m = matrix('https://example.com');
  assert.equal((m.length - 17) % 4, 0);
  for (const [r, c] of [[0, 0], [0, m.length - 7], [m.length - 7, 0]]) assert.ok(m[r].slice(c, c + 7).every(Boolean));
});
test('يدعم العربية ويرفض النص الأطول من السعة', () => {
  assert.ok(matrix('مرحبا بكم في المدينة المنورة'));
  assert.equal(matrix('أ'.repeat(3000)), null);
});
test('نص الواي فاي يحمي الرموز الخاصة', () => {
  assert.equal(wifiText({ ssid: 'بيتي;1', pass: 'a:b', security: 'WPA' }), 'WIFI:T:WPA;S:بيتي\\;1;P:a\\:b;;');
  assert.equal(wifiText({ ssid: 'cafe', pass: 'x', security: 'nopass', hidden: true }), 'WIFI:T:nopass;S:cafe;H:true;;');
});
test('ملف SVG', () => assert.match(toSvg([[true]], '#123456', 0), /viewBox="0 0 1 1".*M0 0h1v1h-1z" fill="#123456"/));
