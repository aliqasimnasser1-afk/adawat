import test from 'node:test';
import assert from 'node:assert/strict';
import { timeDiff, hm, toMinutes } from '../tools/time-diff/logic.js';

test('دوام نهاري مع راحة', () => assert.deepEqual(timeDiff('08:00', '16:30', 60), { span: 510, net: 450, overnight: false }));
test('وردية ليلية', () => assert.deepEqual(timeDiff('22:00', '06:15'), { span: 495, net: 495, overnight: true }));
test('التنسيق والوقت غير الصحيح', () => assert.deepEqual([hm(495), hm(5), toMinutes('25:00')], ['8:15', '0:05', null]));
