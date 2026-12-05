// Admin işlemlerinde gösterilecek hata metni (cümlenin devamı: "Kaydedilemedi: <metin>").
const SESSION_LOST = 'oturumunuz sona ermiş. Lütfen çıkış yapıp tekrar giriş yapın.';
const NETWORK = 'internet bağlantısı kurulamadı. Bağlantınızı kontrol edip tekrar deneyin.';

export function errorText(err) {
  // 42501 = yetki yok; PGRST301/303 = oturum anahtarının (JWT) süresi dolmuş.
  if (err?.code === '42501' || err?.code === 'PGRST301' || err?.code === 'PGRST303' ||
      err?.status === 401 || err?.statusCode === '403') return SESSION_LOST;
  // Tarayıcıların "bağlantı yok" mesajları (Chrome, Safari, Firefox) ve zaman aşımı.
  if (err?.name === 'TimeoutError' || err?.name === 'AbortError' ||
      /failed to fetch|load failed|networkerror|network request failed|importing a module/i.test(err?.message ?? '')) {
    return NETWORK;
  }
  return err?.message || 'bilinmeyen hata';
}
