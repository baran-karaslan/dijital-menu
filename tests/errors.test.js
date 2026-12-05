import { test } from 'node:test';
import assert from 'node:assert/strict';
import { errorText } from '../js/lib/errors.js';

const SESSION = 'oturumunuz sona ermiş. Lütfen çıkış yapıp tekrar giriş yapın.';
const NETWORK = 'internet bağlantısı kurulamadı. Bağlantınızı kontrol edip tekrar deneyin.';

test('yetki ve süresi dolmuş oturum hataları', () => {
  for (const err of [{ code: '42501' }, { status: 401 }, { statusCode: '403' },
    { code: 'PGRST301', message: 'JWT expired' }, { code: 'PGRST303', message: 'JWT expired' }]) {
    assert.equal(errorText(err), SESSION, JSON.stringify(err));
  }
});

test('internet hataları Türkçe', () => {
  for (const message of ['Failed to fetch', 'TypeError: Failed to fetch', 'Load failed',
    'NetworkError when attempting to fetch resource.', 'Network request failed',
    'Failed to fetch dynamically imported module: https://cdn.jsdelivr.net/x',
    'Importing a module script failed.']) {
    assert.equal(errorText({ message }), NETWORK, message);
  }
  assert.equal(errorText({ name: 'TimeoutError', message: 'signal timed out' }), NETWORK);
  assert.equal(errorText({ name: 'AbortError', message: 'The operation was aborted.' }), NETWORK);
});

test('diğer hatalar mesajıyla, mesaj yoksa genel metin', () => {
  assert.equal(errorText({ message: 'Yemek adı boş olamaz.' }), 'Yemek adı boş olamaz.');
  assert.equal(errorText(undefined), 'bilinmeyen hata');
});
