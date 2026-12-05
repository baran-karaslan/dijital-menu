import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, parsePrice, escapeHtml } from '../js/lib/format.js';

test('formatPrice tam sayı', () => assert.equal(formatPrice(450), '450 ₺'));
test('formatPrice binlik', () => assert.equal(formatPrice(1250), '1.250 ₺'));
test('formatPrice kuruşlu', () => assert.equal(formatPrice(450.5), '450,50 ₺'));
test('parsePrice virgül', () => assert.equal(parsePrice('450,50'), 450.5));
test('parsePrice nokta', () => assert.equal(parsePrice(' 450.5 '), 450.5));
test('parsePrice geçersiz', () => {
  for (const v of ['', 'abc', '-5', '0']) assert.equal(parsePrice(v), null);
});
test('escapeHtml', () =>
  assert.equal(escapeHtml(`<b>"Ali" & 'Nazik'</b>`),
    '&lt;b&gt;&quot;Ali&quot; &amp; &#39;Nazik&#39;&lt;/b&gt;'));
test('parsePrice Türkçe binlik nokta', () => {
  assert.equal(parsePrice('1.250'), 1250);
  assert.equal(parsePrice('1.250,50'), 1250.5);
  assert.equal(parsePrice('12.500'), 12500);
});
