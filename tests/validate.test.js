import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toLoginEmail } from '../js/lib/validate.js';

test('toLoginEmail kullanıcı adı', () => assert.equal(toLoginEmail(' Amca ', 'lokanta.local'), 'amca@lokanta.local'));
test('toLoginEmail e-posta', () => assert.equal(toLoginEmail('amca@lokanta.local', 'x'), 'amca@lokanta.local'));
test('toLoginEmail büyük harfli gerçek kullanıcı', () =>
  assert.equal(toLoginEmail('Mehmet', 'lokanta.local'), 'mehmet@lokanta.local'));

import { validateDishForm } from '../js/lib/validate.js';

const ok = { name: ' Kuzu Şiş ', description: 'x', allergens: ['gluten'], calories: '620',
  portions: [{ label: '1 Porsiyon', price: '450,50' }] };
test('geçerli form', () => {
  const r = validateDishForm(ok);
  assert.equal(r.ok, true);
  assert.equal(r.data.name, 'Kuzu Şiş');
  assert.equal(r.data.calories, 620);
  assert.deepEqual(r.data.portions[0], { label: '1 Porsiyon', label_en: '', price: 450.5 });
});
test('boş kalori null', () =>
  assert.equal(validateDishForm({ ...ok, calories: '' }).data.calories, null));
test('fiyat ve kaloride makul üst sınır', () => {
  const big = validateDishForm({ ...ok, calories: '10001', portions: [{ label: '', price: '100.001' }] });
  assert.ok(big.errors.includes('Kalori en fazla 10.000 olabilir.'));
  assert.ok(big.errors.includes('1. porsiyonun fiyatı en fazla 100.000 ₺ olabilir.'));
  const edge = validateDishForm({ ...ok, calories: '10000', portions: [{ label: '', price: '100.000' }] });
  assert.equal(edge.ok, true);
});
test('0 kalori geçerli (su, soda)', () =>
  assert.equal(validateDishForm({ ...ok, calories: '0' }).data.calories, 0));
test('hatalar', () => {
  const r = validateDishForm({ name: ' ', description: '', allergens: [], calories: '-3',
    portions: [{ label: '', price: 'abc' }, { label: 'Az Porsiyon', price: '200' }] });
  assert.equal(r.ok, false);
  assert.deepEqual(r.errors, ['Yemek adı boş olamaz.', 'Kalori geçersiz.',
    '1. porsiyonun adı boş olamaz.', '1. porsiyonun fiyatı geçersiz.']);
});
test('tek porsiyonda ad boş olabilir', () => {
  const r = validateDishForm({ ...ok, portions: [{ label: ' ', price: '220' }] });
  assert.equal(r.ok, true);
  assert.deepEqual(r.data.portions, [{ label: '', label_en: '', price: 220 }]);
});
test('porsiyonsuz', () =>
  assert.ok(validateDishForm({ ...ok, portions: [] }).errors.includes('En az bir porsiyon girilmeli.')));
test('ondalıklı kalori geçersiz', () =>
  assert.ok(validateDishForm({ ...ok, calories: '12,5' }).errors.includes('Kalori geçersiz.')));
test('İngilizce alanlar taşınır', () => {
  const r = validateDishForm({ ...ok, description_en: ' With bulgur ',
    portions: [{ label: 'Tam Porsiyon', label_en: ' Full Portion ', price: '570' }] });
  assert.equal(r.data.description_en, 'With bulgur');
  assert.deepEqual(r.data.portions[0], { label: 'Tam Porsiyon', label_en: 'Full Portion', price: 570 });
});
