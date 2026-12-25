import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from '../vendor/pdf-lib.js';
import { mergeDocs } from '../tools/pdf-merge/logic.js';

const make = async (widths) => { const d = await PDFDocument.create(); widths.forEach((w) => d.addPage([w, 100])); return PDFDocument.load(await d.save()); };

test('الصفحات بالترتيب الصحيح', async () => {
  const out = await PDFDocument.load(await mergeDocs(PDFDocument, [await make([200, 210]), await make([300])]));
  assert.deepEqual(out.getPages().map((p) => p.getWidth()), [200, 210, 300]);
});
