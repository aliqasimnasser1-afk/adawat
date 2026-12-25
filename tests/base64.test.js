import test from 'node:test';
import assert from 'node:assert/strict';
import { encode, decode } from '../tools/base64/logic.js';

test('العربية والإيموجي ذهابًا وعودة', () => {
  for (const s of ['مرحبا 👋', 'hello', 'أ'.repeat(50000)]) for (const url of [false, true]) assert.equal(decode(encode(s, url)), s);
});
test('قيم معروفة', () => {
  assert.equal(encode('hello'), 'aGVsbG8=');
  assert.equal(encode('??>>', true), 'Pz8-Pg');
});
test('النص غير الصالح يرجع null', () => {
  assert.equal(decode('%%%'), null);
  assert.equal(decode('/w=='), null);
});
