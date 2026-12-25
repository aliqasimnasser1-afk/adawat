import test from 'node:test';
import assert from 'node:assert/strict';
import { electricity } from '../tools/electricity/logic.js';

test('مكيف 2000 واط', () => {
  const r = electricity({ watts: 2000, hours: 10, days: 30, price: 0.18 });
  assert.equal(r.kwh, 600);
  assert.equal(Math.round(r.cost), 108);
  assert.equal(r.daily.toFixed(2), '3.60');
});
