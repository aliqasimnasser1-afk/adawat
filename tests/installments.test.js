import test from 'node:test';
import assert from 'node:assert/strict';
import { installments } from '../tools/installments/logic.js';

test('نسبة متناقصة', () => assert.equal(installments(100000, 6, 360, 'reducing').monthly, 599.55));
test('نسبة ثابتة', () => assert.deepEqual(installments(12000, 10, 12, 'flat'), { monthly: 1100, total: 13200, profit: 1200 }));
test('بدون ربح', () => assert.deepEqual(installments(1200, 0, 12, 'reducing'), { monthly: 100, total: 1200, profit: 0 }));
