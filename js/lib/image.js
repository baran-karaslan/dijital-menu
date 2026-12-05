// Oranı koruyarak uzun kenarı en fazla `max` piksel yapar; küçük görselleri büyütmez.
export function fitSize(w, h, max = 800) {
  const scale = Math.min(1, max / Math.max(w, h));
  return { width: Math.round(w * scale), height: Math.round(h * scale) };
}

const TARGET_BYTES = 150 * 1024;

export function extensionFor(type) {
  return { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[type] ?? 'jpg';
}

function toBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

// WebP dener; tarayıcı WebP üretemiyorsa (Safari sessizce PNG verir) JPEG'e geçer.
async function encode(canvas) {
  let type = 'image/webp';
  let blob = await toBlob(canvas, type, 0.8);
  if (!blob || blob.type !== 'image/webp') {
    type = 'image/jpeg';
    blob = await toBlob(canvas, type, 0.8);
  }
  if (blob && blob.size > TARGET_BYTES) blob = await toBlob(canvas, type, 0.6);
  return blob;
}

// Tarayıcıda çalışır: fotoğrafı küçültüp WebP olarak sıkıştırır.
export async function compressImage(file) {
  let bitmap;
  try {
    // Telefonlar dik fotoğrafı yatay kaydedip dosyaya "döndürerek göster" notu (EXIF) ekler;
    // 'from-image' bu nota uyar. Ayarı tanımayan eski tarayıcılar ayarsız yoldan dener.
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
      .catch(() => createImageBitmap(file));
  } catch {
    throw new Error('Bu fotoğraf biçimi desteklenmiyor.');
  }
  const { width, height } = fitSize(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await encode(canvas);
  if (!blob) throw new Error('Bu fotoğraf biçimi desteklenmiyor.');
  return blob;
}
