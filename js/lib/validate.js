import { parsePrice } from './format.js';
import { normalizeDays } from './days.js';

// Yanlışlıkla fazladan sıfır yazılmasını yakalar (ör. 3500 yerine 35000000).
const MAX_PRICE = 100000;
const MAX_CALORIES = 10000;

// Yemek formundan gelen metinleri doğrular ve veritabanına yazılacak biçime çevirir.
export function validateDishForm(values) {
  const errors = [];
  const name = String(values.name ?? '').trim();
  if (!name) errors.push('Yemek adı boş olamaz.');

  const calorieText = String(values.calories ?? '').trim();
  let calories = null;
  if (calorieText) {
    calories = /^\d+$/.test(calorieText) ? Number(calorieText) : NaN;
    if (!(calories >= 0)) errors.push('Kalori geçersiz.'); // 0 = kalorisiz (su, soda)
    else if (calories > MAX_CALORIES) errors.push('Kalori en fazla 10.000 olabilir.');
  }

  const rows = values.portions ?? [];
  if (!rows.length) errors.push('En az bir porsiyon girilmeli.');
  const portions = rows.map((row, i) => {
    const label = String(row.label ?? '').trim();
    const price = parsePrice(row.price ?? '');
    if (!label && rows.length > 1) errors.push(`${i + 1}. porsiyonun adı boş olamaz.`);
    if (price === null) errors.push(`${i + 1}. porsiyonun fiyatı geçersiz.`);
    else if (price > MAX_PRICE) errors.push(`${i + 1}. porsiyonun fiyatı en fazla 100.000 ₺ olabilir.`);
    // Porsiyon adı yoksa (tek fiyat) İngilizcesinin de anlamı yok.
    const label_en = label ? String(row.label_en ?? '').trim() : '';
    return { label, label_en, price };
  });

  if (errors.length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      name,
      description: String(values.description ?? '').trim(),
      description_en: String(values.description_en ?? '').trim(),
      allergens: values.allergens ?? [],
      days: normalizeDays(values.days),
      calories,
      portions,
    },
  };
}

// Giriş ekranındaki kullanıcı adını Supabase'in beklediği e-posta adresine çevirir.
export function toLoginEmail(username, domain) {
  const name = username.trim().toLowerCase();
  return name.includes('@') ? name : `${name}@${domain}`;
}
