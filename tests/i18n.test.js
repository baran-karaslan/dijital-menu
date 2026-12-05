import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pick, detectLang, t } from '../js/lib/i18n.js';

test('pick İngilizce boşsa Türkçe', () => {
  assert.equal(pick('en', 'Tam Porsiyon', 'Full Portion'), 'Full Portion');
  assert.equal(pick('en', 'Tam Porsiyon', '  '), 'Tam Porsiyon');
  assert.equal(pick('en', 'Tam Porsiyon', undefined), 'Tam Porsiyon');
  assert.equal(pick('tr', 'Tam Porsiyon', 'Full Portion'), 'Tam Porsiyon');
});
test('detectLang', () => {
  assert.equal(detectLang(null, 'tr-TR'), 'tr');
  assert.equal(detectLang(null, 'en-GB'), 'en');
  assert.equal(detectLang(null, 'de-DE'), 'en');
  assert.equal(detectLang('tr', 'en-US'), 'tr');
  assert.equal(detectLang('xx', 'tr'), 'tr');
});
test('t', () => {
  assert.equal(t('en', 'calories'), 'Calories');
  assert.equal(t('tr', 'calories'), 'Kalori');
});
