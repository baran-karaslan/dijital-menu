import { escapeHtml as e, formatPrice } from './format.js';
import { allergenLabels } from './allergens.js';
import { t, pick } from './i18n.js';
import { daysLabel } from './days.js';
import { branchesLabel } from './branch.js';

function button(action, label, title = label) {
  return `<button type="button" class="admin-btn" data-action="${action}" title="${e(title)}">${e(label)}</button>`;
}

const EN_MISSING = '<span class="en-missing">EN eksik</span>';
const blank = (s) => !String(s ?? '').trim();

// Admin için: Türkçesi dolu olup İngilizcesi boş alan var mı?
function dishMissingEnglish(dish) {
  return (!blank(dish.description) && blank(dish.description_en)) ||
    (dish.portions ?? []).some((p) => !blank(p.label) && blank(p.label_en));
}

// opts.lang: 'tr' | 'en'. Yemek adı her iki dilde Türkçe kalır.
export function dishHtml(dish, imageUrl, opts = {}) {
  const { admin = false, lang = 'tr' } = opts;
  const image = imageUrl
    ? `<img class="dish-image" src="${e(imageUrl)}" alt="${e(dish.name)}" loading="lazy">`
    : '<div class="dish-image dish-image--empty" aria-hidden="true"></div>';

  const portionList = dish.portions ?? [];
  const labelOf = (p) => pick(lang, p.label, p.label_en);
  const portions = portionList.map((p) =>
    `<li class="portion">${p.label ? `<span class="portion-label">${e(labelOf(p))}</span>` : ''}` +
    `<span class="portion-price">${formatPrice(Number(p.price))}</span></li>`).join('');

  // Kalori her zaman ilk porsiyon içindir: "(Klasik Kent Pide için)" ya da tek porsiyonda "(1 porsiyon için)".
  // İçeceklerde (opts.calorieNote === false) not gösterilmez.
  let calorieBasis = '';
  if (opts.calorieNote !== false) {
    const first = portionList.length > 1 && portionList[0].label ? labelOf(portionList[0]) : null;
    calorieBasis = ` (${e(first ? t(lang, 'caloriesFor').replace('{x}', () => first) : t(lang, 'caloriesPerServing'))})`;
  }

  const description = pick(lang, dish.description, dish.description_en);
  const allergens = allergenLabels(dish.allergens ?? [], lang);
  const text = [
    description ? `<p class="dish-desc">${e(description)}</p>` : '',
    allergens.length ? `<p class="dish-allergens">${t(lang, 'allergens')}: ${e(allergens.join(', '))}</p>` : '',
    dish.calories === 0 ? `<p class="dish-calories">${t(lang, 'noCalories')}</p>`
      : dish.calories ? `<p class="dish-calories">${t(lang, 'calories')}: ~${e(dish.calories)} kcal${calorieBasis}</p>` : '',
  ].join('');

  const controls = admin
    ? `<div class="admin-controls">${button('edit-dish', 'Düzenle')}${button('delete-dish', 'Sil')}` +
      `${button('move-dish-up', '↑', 'Yukarı taşı')}${button('move-dish-down', '↓', 'Aşağı taşı')}</div>`
    : '';
  const missing = admin && dishMissingEnglish(dish) ? EN_MISSING : '';
  // Yalnızca belirli günlerde çıkan yemekte adın hemen altında etiket: "Sadece Cuma" / "Fridays only".
  const days = daysLabel(dish.days, lang);
  const daysTag = days ? `<span class="dish-days" lang="${lang}">${e(days)}</span>` : '';

  // Ad, içerik, alerjen ve kalori sol sütunda; porsiyon ve fiyatlar sağ sütunda durur (bkz. style.css).
  return `<article class="dish" data-id="${e(dish.id)}">${image}<div class="dish-info">` +
    `<h3 class="dish-name" lang="tr">${e(dish.name)}${missing}${daysTag}</h3>` +
    `<ul class="dish-portions">${portions}</ul>` +
    `<div class="dish-text">${text}</div>${controls}</div></article>`;
}

export function categoryHtml(category, imageUrlFor, opts = {}) {
  const { admin = false, lang = 'tr' } = opts;
  const dishes = category.dishes ?? [];
  // İçeceklerde "1 porsiyon için" anlamsız (ör. kutu kola): kalori notu gösterilmez.
  const calorieNote = !category.name.toLocaleLowerCase('tr').includes('içecek');
  const body = dishes.length
    ? dishes.map((d) => dishHtml(d, imageUrlFor(d.image_path), { ...opts, calorieNote })).join('')
    : `<p class="category-empty">${t(lang, 'emptyCategory')}</p>`;

  const controls = admin
    ? `<div class="admin-controls">${button('edit-category', 'Düzenle')}${button('delete-category', 'Sil')}` +
      `${button('move-category-up', '↑', 'Yukarı taşı')}${button('move-category-down', '↓', 'Aşağı taşı')}</div>`
    : '';
  const addDish = admin ? button('add-dish', '+ Yemek ekle') : '';
  const missing = admin && blank(category.name_en) ? EN_MISSING : '';
  // Admin her şubenin kategorilerini görür; tek şubede olanlar işaretlenir ("Sadece Doğu Garajı").
  const onlyIn = admin ? branchesLabel(category.branches) : '';
  const branchTag = onlyIn ? `<span class="branch-tag">${e(onlyIn)}</span>` : '';

  return `<section class="category" data-id="${e(category.id)}">` +
    `<div class="category-head"><button type="button" class="category-toggle" aria-expanded="false">` +
    `<span class="category-name">${e(pick(lang, category.name, category.name_en))}${missing}${branchTag}</span>` +
    `<span class="category-arrow" aria-hidden="true"></span>` +
    `</button>${controls}</div>` +
    `<div class="category-body" hidden>${body}${addDish}</div></section>`;
}

export function menuHtml(categories, imageUrlFor, opts = {}) {
  if (!categories.length) return `<p class="menu-message">${t(opts.lang ?? 'tr', 'emptyMenu')}</p>`;
  return categories.map((c) => categoryHtml(c, imageUrlFor, opts)).join('');
}
