import test from 'node:test';
import assert from 'node:assert/strict';
import { zakat } from '../tools/zakat/logic.js';

test('فوق النصاب', () => assert.deepEqual(zakat({ goldPrice: 400, cash: 100000 }), { nisab: 34000, total: 100000, due: true, amount: 2500 }));
test('أقل من النصاب', () => assert.equal(zakat({ goldPrice: 400, cash: 33999 }).amount, 0));
test('الذهب والديون', () => assert.equal(zakat({ goldPrice: 400, cash: 50000, goldGrams: 100, debts: 10000 }).total, 80000));
