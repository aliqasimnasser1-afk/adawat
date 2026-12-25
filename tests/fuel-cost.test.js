import test from 'node:test';
import assert from 'node:assert/strict';
import { fuelCost } from '../tools/fuel-cost/logic.js';

test('ذهاب وعودة مع التقسيم', () => assert.deepEqual(fuelCost({ distance: 100, efficiency: 10, price: 2, people: 4, round: true }), { km: 200, liters: 20, cost: 40, each: 10, perKm: 0.2 }));
