import test from 'node:test';
import assert from 'node:assert/strict';
import { fromPrice, fromMargin } from '../tools/profit-margin/logic.js';

test('من السعر', () => assert.deepEqual(fromPrice(60, 100), { price: 100, profit: 40, margin: 40, markup: (40 / 60) * 100 }));
test('من الهامش', () => assert.equal(fromMargin(75, 25).price, 100));
test('الخسارة سالبة', () => assert.ok(fromPrice(100, 80).margin < 0));
