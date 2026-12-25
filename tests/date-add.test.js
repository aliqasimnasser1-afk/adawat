import test from 'node:test';
import assert from 'node:assert/strict';
import { parseISO, toISO } from '../js/dates.js';
import { addTo, addWorkdays } from '../tools/date-add/logic.js';

const at = (s, n, u) => toISO(addTo(parseISO(s), n, u));
test('الوحدات والاتجاهان', () => {
  assert.equal(at('2026-01-31', 1, 'month'), '2026-02-28');
  assert.equal(at('2024-02-29', 1, 'year'), '2025-02-28');
  assert.equal(at('2026-03-01', -2, 'week'), '2026-02-15');
});
test('أيام العمل تتجاوز الجمعة والسبت', () => {
  assert.equal(toISO(addWorkdays(parseISO('2026-01-01'), 1)), '2026-01-04'); // الخميس ثم الأحد
  assert.equal(toISO(addWorkdays(parseISO('2026-01-04'), -1)), '2026-01-01');
});
