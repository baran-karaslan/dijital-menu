import { test } from 'node:test';
import assert from 'node:assert/strict';
import { daysLabel, normalizeDays } from '../js/lib/days.js';
import { dishHtml } from '../js/lib/render.js';
import { validateDishForm } from '../js/lib/validate.js';

test('tek gün', () => {
  assert.equal(daysLabel([5], 'tr'), 'Sadece Cuma');
  assert.equal(daysLabel([5], 'en'), 'Fridays only');
});

test('iki ve daha çok gün, sıralı', () => {
  assert.equal(daysLabel([5, 2], 'tr'), 'Sadece Salı ve Cuma');
  assert.equal(daysLabel([5, 2], 'en'), 'Tuesdays & Fridays only');
  assert.equal(daysLabel([1, 3, 5], 'tr'), 'Sadece Pazartesi, Çarşamba ve Cuma');
  assert.equal(daysLabel([1, 3, 5], 'en'), 'Mondays, Wednesdays & Fridays only');
});

test('boş, eksik ya da yedi günün hepsi = her gün, etiket yok', () => {
  assert.equal(daysLabel([], 'tr'), '');
  assert.equal(daysLabel(undefined, 'en'), '');
  assert.equal(daysLabel([1, 2, 3, 4, 5, 6, 7], 'tr'), '');
});

test('normalizeDays tekrarı ve geçersiz günü atar', () => {
  assert.deepEqual(normalizeDays([5, '2', 5, 0, 9]), [2, 5]);
});

test('menüde etiket adın altında, dile göre', () => {
  const dish = { id: 'd', name: 'Tandır', days: [5], portions: [{ label: '', price: 570 }] };
  assert.ok(dishHtml(dish, null).includes('<span class="dish-days" lang="tr">Sadece Cuma</span></h3>'));
  assert.ok(dishHtml(dish, null, { lang: 'en' }).includes('<span class="dish-days" lang="en">Fridays only</span>'));
  assert.ok(!dishHtml({ ...dish, days: [] }, null).includes('dish-days'));
});

test('formdan gelen günler temizlenip taşınır', () => {
  const r = validateDishForm({ name: 'Tandır', days: [5, 2, 5], portions: [{ label: '', price: '570' }] });
  assert.deepEqual(r.data.days, [2, 5]);
  const all = validateDishForm({ name: 'X', days: [1, 2, 3, 4, 5, 6, 7], portions: [{ label: '', price: '1' }] });
  assert.deepEqual(all.data.days, []);
});
