// Yalnızca belirli günlerde çıkan yemekler. Günler ISO numarasıyla tutulur: 1 = Pazartesi … 7 = Pazar.
// Boş liste (ya da yedi günün hepsi) = her gün var, etiket gösterilmez.
export const DAYS = [
  { n: 1, tr: 'Pazartesi', short: 'Pzt', en: 'Mondays' },
  { n: 2, tr: 'Salı', short: 'Sal', en: 'Tuesdays' },
  { n: 3, tr: 'Çarşamba', short: 'Çar', en: 'Wednesdays' },
  { n: 4, tr: 'Perşembe', short: 'Per', en: 'Thursdays' },
  { n: 5, tr: 'Cuma', short: 'Cum', en: 'Fridays' },
  { n: 6, tr: 'Cumartesi', short: 'Cmt', en: 'Saturdays' },
  { n: 7, tr: 'Pazar', short: 'Paz', en: 'Sundays' },
];

// Tekrarsız, sıralı, geçerli günler; yedisi birden seçiliyse "her gün" demektir → [].
export function normalizeDays(days) {
  const set = [...new Set((days ?? []).map(Number))].filter((n) => n >= 1 && n <= 7).sort((a, b) => a - b);
  return set.length === 7 ? [] : set;
}

// [5] → "Sadece Cuma" / "Fridays only"; [2, 5] → "Sadece Salı ve Cuma" / "Tuesdays & Fridays only"
export function daysLabel(days, lang = 'tr') {
  const list = normalizeDays(days).map((n) => DAYS[n - 1]);
  if (!list.length) return '';
  const names = list.map((d) => (lang === 'en' ? d.en : d.tr));
  const joined = names.length === 1 ? names[0]
    : `${names.slice(0, -1).join(', ')}${lang === 'en' ? ' & ' : ' ve '}${names.at(-1)}`;
  return lang === 'en' ? `${joined} only` : `Sadece ${joined}`;
}
