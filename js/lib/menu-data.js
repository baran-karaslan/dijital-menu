function bySortOrder(a, b) {
  return (a.sort_order ?? 0) - (b.sort_order ?? 0)
    || String(a.name ?? a.label ?? '').localeCompare(String(b.name ?? b.label ?? ''), 'tr');
}

export function normalizeMenu(rows) {
  return [...rows].sort(bySortOrder).map(({ dishes = [], ...category }) => ({
    ...category,
    dishes: [...dishes].sort(bySortOrder).map(({ dish_portions = [], ...dish }) => ({
      ...dish,
      portions: [...dish_portions].sort(bySortOrder),
    })),
  }));
}
