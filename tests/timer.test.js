import test from 'node:test';
import assert from 'node:assert/strict';
import { mmss, toMs } from '../tools/timer/logic.js';

test('العرض يقرّب للثانية الأعلى', () => assert.deepEqual([mmss(300000), mmss(1), mmss(0), mmss(3661000)], ['05:00', '00:01', '00:00', '1:01:01']));
test('المدة', () => {
  assert.equal(toMs({ h: null, m: 1.5, s: 10 }), 100000);
  assert.ok(Number.isNaN(toMs({ h: -1 })));
});
