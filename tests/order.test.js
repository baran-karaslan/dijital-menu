import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextSortOrder, moveItem } from '../js/lib/order.js';

test('nextSortOrder', () => {
  assert.equal(nextSortOrder([]), 1);
  assert.equal(nextSortOrder([{ sort_order: 3 }, { sort_order: 7 }]), 8);
});
const L = [{ id: 'a', sort_order: 1 }, { id: 'b', sort_order: 2 }, { id: 'c', sort_order: 3 }];
test('moveItem yukarı', () =>
  assert.deepEqual(moveItem(L, 'b', 'up'), [{ id: 'b', sort_order: 1 }, { id: 'a', sort_order: 2 }]));
test('moveItem aşağı', () =>
  assert.deepEqual(moveItem(L, 'b', 'down'), [{ id: 'b', sort_order: 3 }, { id: 'c', sort_order: 2 }]));
test('moveItem uçlarda boş', () => {
  assert.deepEqual(moveItem(L, 'a', 'up'), []);
  assert.deepEqual(moveItem(L, 'c', 'down'), []);
});
test('moveItem eşit sıralar', () => {
  const r = moveItem([{ id: 'a', sort_order: 0 }, { id: 'b', sort_order: 0 }], 'b', 'up');
  assert.deepEqual(r.sort((x, y) => x.sort_order - y.sort_order).map(x => x.id), ['b', 'a']);
});
