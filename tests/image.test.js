import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fitSize } from '../js/lib/image.js';

test('fitSize yatay/dikey/küçük', () => {
  assert.deepEqual(fitSize(4032, 3024), { width: 800, height: 600 });
  assert.deepEqual(fitSize(3024, 4032), { width: 600, height: 800 });
  assert.deepEqual(fitSize(500, 300), { width: 500, height: 300 });
});
test('fitSize yuvarlar', () => assert.deepEqual(fitSize(1000, 333), { width: 800, height: 266 }));

import { extensionFor } from '../js/lib/image.js';
test('extensionFor gerçek dosya türüne göre uzantı verir (Safari WebP üretemez)', () => {
  assert.equal(extensionFor('image/webp'), 'webp');
  assert.equal(extensionFor('image/jpeg'), 'jpg');
  assert.equal(extensionFor('image/png'), 'png');
});
