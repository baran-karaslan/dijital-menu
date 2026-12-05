export const ALLERGENS = [
  { key: 'gluten', label: 'Gluten', label_en: 'Gluten' },
  { key: 'kabuklular', label: 'Kabuklu deniz ürünleri', label_en: 'Crustaceans' },
  { key: 'yumurta', label: 'Yumurta', label_en: 'Eggs' },
  { key: 'balik', label: 'Balık', label_en: 'Fish' },
  { key: 'yer_fistigi', label: 'Yer fıstığı', label_en: 'Peanuts' },
  { key: 'soya', label: 'Soya', label_en: 'Soy' },
  { key: 'sut', label: 'Süt', label_en: 'Milk' },
  { key: 'sert_kabuklu', label: 'Sert kabuklu meyveler', label_en: 'Tree nuts' },
  { key: 'kereviz', label: 'Kereviz', label_en: 'Celery' },
  { key: 'hardal', label: 'Hardal', label_en: 'Mustard' },
  { key: 'susam', label: 'Susam', label_en: 'Sesame' },
  { key: 'sulfit', label: 'Sülfit', label_en: 'Sulphites' },
  { key: 'aci_bakla', label: 'Acı bakla (lupin)', label_en: 'Lupin' },
  { key: 'yumusakcalar', label: 'Yumuşakçalar', label_en: 'Molluscs' },
];

export function allergenLabels(keys, lang = 'tr') {
  return ALLERGENS.filter((a) => keys.includes(a.key)).map((a) => (lang === 'en' ? a.label_en : a.label));
}
