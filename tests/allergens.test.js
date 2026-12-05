import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALLERGENS, allergenLabels } from '../js/lib/allergens.js';

test('14 alerjen', () => assert.equal(ALLERGENS.length, 14));
test('allergenLabels sıra ve bilinmeyen', () =>
  assert.deepEqual(allergenLabels(['sut', 'xyz', 'gluten']), ['Gluten', 'Süt']));
test('allergenLabels en', () => assert.deepEqual(allergenLabels(['sut', 'gluten'], 'en'), ['Gluten', 'Milk']));
test('her alerjenin İngilizcesi var', () => assert.ok(ALLERGENS.every((a) => a.label_en)));
