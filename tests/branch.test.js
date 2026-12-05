import { test } from 'node:test';
import assert from 'node:assert/strict';
import { branchFromSearch, availableIn, branchesLabel, normalizeBranches } from '../js/lib/branch.js';
import { categoryHtml } from '../js/lib/render.js';

test('adresten şube: ?sube=2 ikinci şube, diğer her şey ana şube', () => {
  assert.equal(branchFromSearch('?sube=2'), 2);
  assert.equal(branchFromSearch(''), 1);
  assert.equal(branchFromSearch('?sube=9'), 1);
  assert.equal(branchFromSearch('?sube=abc'), 1);
});

test('kategori şubede var mı', () => {
  assert.equal(availableIn({ branches: [] }, 2), true);          // her şubede
  assert.equal(availableIn({}, 1), true);                          // sütun yoksa da her şubede
  assert.equal(availableIn({ branches: [1] }, 2), false);
  assert.equal(availableIn({ branches: [2] }, 2), true);
  assert.equal(availableIn({ branches: [1, 2] }, 2), true);
});

test('tüm şubeler seçiliyse boş liste (her şubede)', () => {
  assert.deepEqual(normalizeBranches([2, 1, 2]), []);
  assert.deepEqual(normalizeBranches([2, 7]), [2]);
});

test('admin etiketi yalnız tek şubedeki kategoride, müşteri görmez', () => {
  assert.equal(branchesLabel([2]), 'Sadece Doğu Garajı');
  assert.equal(branchesLabel([]), '');
  const cat = { id: 'c', name: 'Börekler', branches: [2], dishes: [] };
  assert.ok(categoryHtml(cat, () => null, { admin: true }).includes('Sadece Doğu Garajı'));
  assert.ok(!categoryHtml(cat, () => null).includes('branch-tag'));
});
