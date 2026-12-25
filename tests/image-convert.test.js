import test from 'node:test';
import assert from 'node:assert/strict';
import { TARGETS, hasQuality } from '../tools/image-convert/logic.js';
import { rename } from '../js/names.js';

test('خيار الجودة للصيغ المضغوطة فقط', () => {
  assert.deepEqual(TARGETS.filter(([t]) => hasQuality(t)).map(([, n]) => n), ['JPG', 'WebP']);
});
test('يغيّر الامتداد فقط', () => assert.equal(rename('صورة رحلة.heic', '', 'jpg'), 'صورة رحلة.jpg'));
