import test from 'node:test';
import assert from 'node:assert/strict';
import { overtime } from '../tools/overtime/logic.js';

test('بدون بدلات تصبح الساعة مرة ونصف', () => assert.deepEqual(overtime({ basic: 4800, hours: 10 }), { hour: 20, rate: 30, total: 300 }));
test('الزيادة على الأساسي فقط', () => assert.equal(overtime({ basic: 4800, allowances: 2400, hours: 1 }).rate, 40));
