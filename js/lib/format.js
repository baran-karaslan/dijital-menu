const wholeFmt = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const centsFmt = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatPrice(value) {
  const fmt = Number.isInteger(value) ? wholeFmt : centsFmt;
  return `${fmt.format(value)} ₺`;
}

export function parsePrice(input) {
  let s = String(input).trim();
  // "1.250" ve "1.250,50": Türkçede nokta binlik ayırıcıdır.
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
  const n = Number(s.replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}
