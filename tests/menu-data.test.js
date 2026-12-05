import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeMenu } from '../js/lib/menu-data.js';

test('normalizeMenu sıralar ve portions adlandırır', () => {
  const out = normalizeMenu([
    { id: 'b', name: 'Izgara', sort_order: 2, dishes: [] },
    { id: 'a', name: 'Çorba', sort_order: 1, dishes: [
      { id: 'd2', name: 'Ezo', sort_order: 2, dish_portions: [] },
      { id: 'd1', name: 'Mercimek', sort_order: 1, dish_portions: [
        { id: 'p2', label: '1,5 Porsiyon', sort_order: 2 },
        { id: 'p1', label: '1 Porsiyon', sort_order: 1 }] }] }]);
  assert.deepEqual(out.map(c => c.id), ['a', 'b']);
  assert.deepEqual(out[0].dishes.map(d => d.id), ['d1', 'd2']);
  assert.deepEqual(out[0].dishes[0].portions.map(p => p.id), ['p1', 'p2']);
  assert.deepEqual(out[1].dishes, []);
});
test('normalizeMenu eşit sırada ada göre, eksik dizi boş', () => {
  const out = normalizeMenu([
    { id: 'z', name: 'Tatlı', sort_order: 0 },
    { id: 'c', name: 'Çorba', sort_order: 0, dishes: [{ id: 'd', name: 'X', sort_order: 0 }] }]);
  assert.deepEqual(out.map(c => c.id), ['c', 'z']);
  assert.deepEqual(out[1].dishes, []);
  assert.deepEqual(out[0].dishes[0].portions, []);
});
