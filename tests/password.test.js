import test from 'node:test';
import assert from 'node:assert/strict';
import { generate, strength, randomInt } from '../tools/password/logic.js';

const all = { upper: true, lower: true, digits: true, symbols: true };
test('الطول الصحيح ورمز من كل نوع', () => {
  for (let i = 0; i < 300; i++) {
    const p = generate(8, all);
    assert.equal(p.length, 8);
    for (const re of [/[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9]/]) assert.match(p, re);
  }
});
test('استبعاد الرموز المتشابهة', () => {
  for (let i = 0; i < 200; i++) assert.doesNotMatch(generate(64, { ...all, clear: true }), /[O0Il1|]/);
});
test('لا نوع مختار', () => assert.equal(generate(10, {}), ''));
test('التوزيع العشوائي متقارب', () => {
  const n = Array(10).fill(0);
  for (let i = 0; i < 20000; i++) n[randomInt(10)]++;
  assert.ok(n.every((c) => c > 1700 && c < 2300), String(n));
});
test('القوة تزيد مع الطول', () => assert.ok(strength(20, all).bits > strength(8, all).bits));
