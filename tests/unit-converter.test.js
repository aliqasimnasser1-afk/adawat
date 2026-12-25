import test from 'node:test';
import assert from 'node:assert/strict';
import { convert, pretty, GROUPS } from '../tools/unit-converter/logic.js';

test('قيم معروفة', () => {
  assert.equal(pretty(convert(1, 'length', 'mi', 'km')), '1.609344');
  assert.equal(pretty(convert(100, 'temp', 'c', 'f')), '212');
  assert.equal(pretty(convert(-40, 'temp', 'f', 'c')), '-40');
  assert.equal(pretty(convert(1, 'data', 'GiB', 'MiB')), '1,024');
  assert.equal(pretty(convert(100, 'speed', 'kmh', 'ms')), '27.777778');
});
test('التحويل ثم العودة يعطي نفس القيمة لكل الوحدات', () => {
  for (const [g, { units }] of Object.entries(GROUPS)) for (const a of Object.keys(units)) for (const b of Object.keys(units)) {
    assert.ok(Math.abs(convert(convert(7, g, a, b), g, b, a) - 7) < 1e-9, `${g} ${a} ${b}`);
  }
});
