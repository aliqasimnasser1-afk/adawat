import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument, degrees } from '../vendor/pdf-lib.js';
import { rotatePages } from '../tools/pdf-rotate/logic.js';

test('يدور الصفحات المختارة فقط ويجمع الزاوية الحالية', async () => {
  const d = await PDFDocument.create();
  for (let i = 0; i < 3; i++) d.addPage();
  d.getPage(1).setRotation(degrees(270));
  rotatePages(degrees, d, [2, 3, 3], 90);
  assert.deepEqual(d.getPages().map((p) => p.getRotation().angle), [0, 0, 90]);
  rotatePages(degrees, d, [1], -90);
  assert.equal(d.getPage(0).getRotation().angle, 270);
});
