import test from 'node:test';
import assert from 'node:assert/strict';
import { netSalary } from '../tools/net-salary/logic.js';

test('الخصم على الأساسي والسكن فقط', () => assert.deepEqual(netSalary({ basic: 8000, housing: 2000, other: 1000 }), { gross: 11000, base: 10000, insurance: 975, net: 10025 }));
test('سقف الأجر الخاضع', () => assert.equal(netSalary({ basic: 60000, rate: 10 }).insurance, 4500));
test('بدون تأمينات', () => assert.equal(netSalary({ basic: 5000, rate: 0, deductions: 200 }).net, 4800));
