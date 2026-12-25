import test from 'node:test';
import assert from 'node:assert/strict';
import { bearing, distanceKm, compass, CITIES } from '../tools/qibla/logic.js';

const near = (a, b, d) => assert.ok(Math.abs(a - b) < d, `${a} ليس قريبًا من ${b}`);
test('زوايا معروفة', () => {
  near(bearing(...CITIES['لندن']), 119, 0.5);
  near(bearing(...CITIES['نيويورك']), 58.5, 0.5);
  near(bearing(...CITIES['جاكرتا']), 295.1, 0.5);
  near(bearing(...CITIES['القاهرة']), 136.1, 0.5);
});
test('المسافة والجهة', () => {
  near(distanceKm(...CITIES['المدينة']), 339, 5);
  assert.equal(compass(119), 'الجنوب الشرقي');
  assert.equal(compass(359), 'الشمال');
});
