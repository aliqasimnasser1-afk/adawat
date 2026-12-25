import test from 'node:test';
import assert from 'node:assert/strict';
import { discount } from '../tools/discount/logic.js';

test('خصم واحد', () => assert.deepEqual(discount(300, 30), { final: 210, saved: 90, effective: 30 }));
test('الخصمان لا يُجمعان', () => assert.deepEqual(discount(100, 50, 20), { final: 40, saved: 60, effective: 60 }));
test('السعر صفر لا يسبب قسمة على صفر', () => assert.equal(discount(0, 10).effective, 0));
