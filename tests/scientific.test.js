import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate } from '../tools/scientific/logic.js';

const v = (s, o) => evaluate(s, o).value;
test('أولوية العمليات', () => {
  assert.equal(v('2+3×4'), 14);
  assert.equal(v('-2^2'), -4);
  assert.equal(v('2^3^2'), 512);
  assert.equal(v('2^-1'), 0.5);
  assert.equal(v('0.1+0.2'), 0.3);
});
test('الضرب الضمني والدوال', () => {
  assert.equal(v('2(3+4)'), 14);
  assert.equal(v('√16 + 5!'), 124);
  assert.equal(v('sin(30)'), 0.5);
  assert.equal(v('cos(90)'), 0);
  assert.equal(v('tan(45)'), 1);
  assert.match(evaluate('tan(90)').error, /غير معرّف/);
  assert.equal(v('sin(pi/2)', { degrees: false }), 1);
  assert.equal(v('200×15%'), 30);
  assert.equal(v('١٢÷٤'), 3);
});
test('الأخطاء', () => {
  assert.match(evaluate('1/0').error, /صفر/);
  assert.match(evaluate('(1+2').error, /قوس/);
  assert.match(evaluate('2+').error, /ناقصة/);
  assert.match(evaluate('alert(1)').error, /alert/);
  assert.ok(evaluate('sqrt(-1)').error);
});
