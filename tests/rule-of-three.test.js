import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from '../tools/rule-of-three/logic.js';

test('طردي وعكسي', () => assert.deepEqual([solve(3, 12, 5), solve(4, 6, 8, true)], [20, 3]));
