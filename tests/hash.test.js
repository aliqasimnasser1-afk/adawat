import test from 'node:test';
import assert from 'node:assert/strict';
import { digest, sameHash } from '../tools/hash/logic.js';

test('قيم معروفة', async () => {
  assert.equal(await digest('SHA-256', 'abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(await digest('SHA-1', new TextEncoder().encode('abc')), 'a9993e364706816aba3e25717850c26c9cd0d89d');
});
test('المقارنة تتجاهل حالة الحروف والمسافات', () => {
  assert.ok(sameHash(' ABC1\n', 'abc1'));
  assert.ok(!sameHash('abc1', 'abc2'));
});
