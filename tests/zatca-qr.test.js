import test from 'node:test';
import assert from 'node:assert/strict';
import { invoiceQr, tlvBase64 } from '../tools/zatca-qr/logic.js';

const good = { seller: 'متجر أدوات', vatNumber: '300000000000003', time: new Date(Date.UTC(2026, 0, 2, 9, 5)), total: 115, vat: 15 };
test('ترتيب الحقول الخمسة وأطوالها', () => {
  const b = Buffer.from(invoiceQr(good).text, 'base64');
  const out = [];
  for (let i = 0; i < b.length; i += 2 + b[i + 1]) out.push([b[i], b.subarray(i + 2, i + 2 + b[i + 1]).toString('utf8')]);
  assert.deepEqual(out, [[1, 'متجر أدوات'], [2, '300000000000003'], [3, '2026-01-02T09:05:00Z'], [4, '115.00'], [5, '15.00']]);
});
test('يرفض البيانات الناقصة', () => {
  assert.match(invoiceQr({ ...good, vatNumber: '123' }).error, /15/);
  assert.ok(invoiceQr({ ...good, seller: ' ' }).error);
  assert.throws(() => tlvBase64(['a'.repeat(300)]));
});
