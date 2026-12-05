import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dishHtml, categoryHtml, menuHtml } from '../js/lib/render.js';

const dish = { id: 'd1', name: 'Kuzu <Şiş>', description: 'Közlenmiş domates, biber',
  allergens: ['gluten'], image_path: null, calories: 620,
  portions: [{ label: '1 Porsiyon', price: 450 },
             { label: '1,5 Porsiyon', price: 650 }] };

test('dishHtml içerik', () => {
  const h = dishHtml(dish, null);
  assert.ok(h.includes('Kuzu &lt;Şiş&gt;'));
  assert.ok(!h.includes('<Şiş>'));
  assert.ok(h.includes('450 ₺') && h.includes('650 ₺'));
  assert.ok(h.includes('Kalori: ~620 kcal (1 Porsiyon için)') && h.includes('Gluten'));
  assert.ok(h.includes('dish-image--empty'));
});
test('dishHtml boş alerjen ve kalori satırı yok', () => {
  const h = dishHtml({ ...dish, allergens: [], calories: null }, null);
  assert.ok(!h.includes('Alerjen') && !h.includes('kcal'));
});
test('dishHtml görsel ve içerik kaçışlanır', () => {
  const h = dishHtml({ ...dish, description: '<script>x</script>' }, 'https://x/a.webp?"q');
  assert.ok(!h.includes('<script>'));
  assert.ok(h.includes('src="https://x/a.webp?&quot;q"') && h.includes('loading="lazy"'));
});
test('admin kontrolleri yalnız admin modda', () => {
  assert.ok(!dishHtml(dish, null).includes('data-action'));
  assert.ok(dishHtml(dish, null, { admin: true }).includes('data-action="edit-dish"'));
});
test('boş kategori mesajı', () =>
  assert.ok(categoryHtml({ id: 'c', name: 'Tatlı', dishes: [] }, () => null)
    .includes('Bu kategoride henüz yemek yok.')));
test('kategori başlığı kaçışlanır ve kapalı gelir', () => {
  const h = categoryHtml({ id: 'c', name: '<i>x</i>', dishes: [] }, () => null);
  assert.ok(h.includes('&lt;i&gt;') && h.includes('aria-expanded="false"') && h.includes('hidden'));
});
test('kategori admin kontrolleri', () => {
  const c = { id: 'c', name: 'Tatlı', dishes: [] };
  assert.ok(!categoryHtml(c, () => null).includes('data-action'));
  const h = categoryHtml(c, () => null, { admin: true });
  for (const a of ['edit-category', 'delete-category', 'move-category-up', 'move-category-down', 'add-dish'])
    assert.ok(h.includes(`data-action="${a}"`), a);
});
test('menuHtml kategorileri sırayla dizer, boşsa mesaj', () => {
  const h = menuHtml([{ id: 'a', name: 'Çorba', dishes: [] }, { id: 'b', name: 'Izgara', dishes: [] }], () => null);
  assert.ok(h.indexOf('Çorba') < h.indexOf('Izgara'));
  assert.ok(menuHtml([], () => null).includes('Menü henüz hazırlanıyor.'));
});

test('kalori ilk porsiyonun adıyla yazılır', () => {
  const pide = { id: 'p', name: 'Kıymalı Pide', allergens: [], calories: 865,
    portions: [{ label: 'Klasik Kent Pide', price: 270 }, { label: 'İnce Uzun Pide', price: 300 }] };
  assert.ok(dishHtml(pide, null).includes('Kalori: ~865 kcal (Klasik Kent Pide için)'));
});
test('tek porsiyonlu yemekte parantez ve boş porsiyon adı çıkmaz', () => {
  const corba = { id: 'c', name: 'Mercimek Çorbası', allergens: [], calories: 205,
    portions: [{ label: '', price: 220 }] };
  const h = dishHtml(corba, null);
  assert.ok(h.includes('Kalori: ~205 kcal (1 porsiyon için)</p>'));
  assert.ok(h.includes('220 ₺'));
  assert.ok(!h.includes('portion-label'));
});

const pideEn = { id: 'p', name: 'Kıymalı Pide', description: 'Dana kıyma', description_en: 'Minced beef',
  allergens: ['gluten'], calories: 865,
  portions: [{ label: 'Klasik Kent Pide', label_en: 'Classic Kent Pide', price: 270 }, { label: 'İnce Uzun Pide', label_en: '', price: 300 }] };
test('dishHtml İngilizce', () => {
  const h = dishHtml(pideEn, null, { lang: 'en' });
  assert.ok(h.includes('Kıymalı Pide') && h.includes('Minced beef'));
  assert.ok(h.includes('Classic Kent Pide') && h.includes('İnce Uzun Pide'));
  assert.ok(h.includes('Allergens: Gluten') && h.includes('Calories: ~865 kcal (for Classic Kent Pide)'));
});
test('EN eksik işareti yalnız admin modda', () => {
  assert.ok(dishHtml(pideEn, null, { admin: true }).includes('EN eksik'));
  assert.ok(!dishHtml(pideEn, null, { lang: 'en' }).includes('EN eksik'));
  const full = { ...pideEn, portions: [{ label: 'Klasik Kent Pide', label_en: 'Classic', price: 270 }] };
  assert.ok(!dishHtml(full, null, { admin: true }).includes('EN eksik'));
});
test('kategori İngilizce adı ve boş mesaj', () => {
  const h = categoryHtml({ id: 'c', name: 'Tatlılar', name_en: 'Desserts', dishes: [] }, () => null, { lang: 'en' });
  assert.ok(h.includes('Desserts') && h.includes('No dishes in this category yet.'));
  assert.ok(categoryHtml({ id: 'c', name: 'Tatlılar', name_en: '', dishes: [] }, () => null, { admin: true }).includes('EN eksik'));
});
test('menuHtml İngilizce boş mesaj', () =>
  assert.ok(menuHtml([], () => null, { lang: 'en' }).includes('The menu is being prepared.')));
test('tek porsiyon İngilizce: per serving', () => {
  const d = { id: 'd', name: 'Adana', allergens: [], calories: 620, portions: [{ label: '', price: 380 }] };
  assert.ok(dishHtml(d, null, { lang: 'en' }).includes('Calories: ~620 kcal (per serving)</p>'));
});
test('yemek adı İngilizce menüde de Türkçe okunur (lang="tr")', () =>
  assert.ok(dishHtml(pideEn, null, { lang: 'en' }).includes('<h3 class="dish-name" lang="tr">Kıymalı Pide')));
test('porsiyon adındaki $ işareti kalori notunu bozmaz', () => {
  const d = { id: 'd', name: 'X', allergens: [], calories: 100,
    portions: [{ label: "Büyük $' boy", price: 10 }, { label: 'Küçük', price: 5 }] };
  assert.ok(dishHtml(d, null).includes("(Büyük $&#39; boy için)") || dishHtml(d, null).includes("(Büyük $' boy için)"));
});
test('0 kalori "Kalori yok" yazılır, boş kalori hiç yazılmaz', () => {
  const su = { id: 's', name: 'Su', allergens: [], calories: 0, portions: [{ label: '500 ml', price: 25 }] };
  const tr = categoryHtml({ id: 'i', name: 'İçecekler', dishes: [su] }, () => null);
  assert.ok(tr.includes('<p class="dish-calories">Kalori yok</p>') && !tr.includes('kcal'));
  const en = categoryHtml({ id: 'i', name: 'İçecekler', name_en: 'Drinks', dishes: [su] }, () => null, { lang: 'en' });
  assert.ok(en.includes('<p class="dish-calories">No calories</p>'));
  assert.ok(!dishHtml({ ...su, calories: null }, null).includes('dish-calories'));
});
test('içecekler kategorisinde kalori notu çıkmaz', () => {
  const ayran = { id: 'a', name: 'Ayran', allergens: ['sut'], calories: 75, portions: [{ label: '', price: 50 }] };
  const h = categoryHtml({ id: 'i', name: 'İçecekler', dishes: [ayran] }, () => null);
  assert.ok(h.includes('Kalori: ~75 kcal</p>'));
  const en = categoryHtml({ id: 'i', name: 'İÇECEKLER', name_en: 'Drinks', dishes: [ayran] }, () => null, { lang: 'en' });
  assert.ok(en.includes('Calories: ~75 kcal</p>'));
});
