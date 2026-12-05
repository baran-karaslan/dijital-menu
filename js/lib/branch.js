// Şubeler. Her şubenin QR kodu kendi adresini taşır: ana şube "/", ikinci şube "/?sube=2".
// Kategorinin branches listesi boşsa (ya da tüm şubeleri içeriyorsa) kategori her şubede vardır.
// name: logonun altında ve sekme başlığında görünen ad (null = sayfadaki mevcut ad).
export const BRANCHES = [
  { n: 1, name: null, label: 'Ana şube' },
  { n: 2, name: 'Kent Pide (Doğu Garajı Şubesi)', label: 'Doğu Garajı' },
];

// "?sube=2" → 2. Tanınmayan ya da eksik değer ana şubeyi açar.
export function branchFromSearch(search) {
  const n = Number(new URLSearchParams(search).get('sube'));
  return BRANCHES.some((b) => b.n === n) ? n : 1;
}

export function normalizeBranches(list) {
  const set = [...new Set((list ?? []).map(Number))]
    .filter((n) => BRANCHES.some((b) => b.n === n)).sort((a, b) => a - b);
  return set.length === BRANCHES.length ? [] : set;
}

export function availableIn(category, branch) {
  const list = normalizeBranches(category.branches);
  return !list.length || list.includes(branch);
}

// Yalnızca admin görünümü için: [2] → "Sadece Doğu Garajı"; her şubede varsa ''.
export function branchesLabel(list) {
  const names = normalizeBranches(list).map((n) => BRANCHES.find((b) => b.n === n).label);
  return names.length ? `Sadece ${names.join(' ve ')}` : '';
}
