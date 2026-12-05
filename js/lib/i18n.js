// Müşteri menüsünün sabit yazıları (admin paneli yalnızca Türkçe).
export const STRINGS = {
  tr: {
    allergens: 'Alerjen',
    calories: 'Kalori',
    caloriesPerServing: '1 porsiyon için',
    noCalories: 'Kalori yok',
    menu: 'Menü',
    logo: 'logosu',
    caloriesFor: '{x} için',
    imageNote: 'Görseller temsilidir.',
    emptyCategory: 'Bu kategoride henüz yemek yok.',
    emptyMenu: 'Menü henüz hazırlanıyor.',
    loadError: 'Menü şu an yüklenemedi, lütfen biraz sonra tekrar deneyin.',
    loading: 'Menü yükleniyor',
    backToTop: 'Başa dön',
  },
  en: {
    allergens: 'Allergens',
    calories: 'Calories',
    caloriesPerServing: 'per serving',
    noCalories: 'No calories',
    menu: 'Menu',
    logo: 'logo',
    caloriesFor: 'for {x}',
    imageNote: 'Images are for illustration purposes.',
    emptyCategory: 'No dishes in this category yet.',
    emptyMenu: 'The menu is being prepared.',
    loadError: 'The menu could not be loaded. Please try again shortly.',
    loading: 'Loading menu',
    backToTop: 'Back to top',
  },
};

export function t(lang, key) {
  return (STRINGS[lang] ?? STRINGS.tr)[key];
}

// İngilizce metin boşsa Türkçesi gösterilir: menüde hiçbir zaman boş yazı çıkmaz.
export function pick(lang, tr, en) {
  return lang === 'en' && String(en ?? '').trim() ? en : tr;
}

export function detectLang(stored, browserLang) {
  if (stored === 'tr' || stored === 'en') return stored;
  return String(browserLang ?? '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
}
