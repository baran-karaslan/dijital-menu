export function nextSortOrder(items) {
  return items.length ? Math.max(...items.map((i) => i.sort_order)) + 1 : 1;
}

// items ekranda göründüğü sırayla gelir. Dönen dizi: yalnızca sort_order'ı değişen öğeler.
export function moveItem(items, id, direction) {
  const i = items.findIndex((it) => it.id === id);
  const j = direction === 'up' ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= items.length) return [];

  if (items[i].sort_order !== items[j].sort_order) {
    return [
      { id: items[i].id, sort_order: items[j].sort_order },
      { id: items[j].id, sort_order: items[i].sort_order },
    ];
  }

  // Eşit sıra numaraları: önce 1..n diye yeniden numarala, sonra yer değiştir.
  const order = items.map((it, k) => ({ id: it.id, sort_order: k + 1 }));
  [order[i].sort_order, order[j].sort_order] = [order[j].sort_order, order[i].sort_order];
  return order.filter((it, k) => it.sort_order !== items[k].sort_order);
}
