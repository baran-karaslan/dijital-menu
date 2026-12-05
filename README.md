# Dijital Menü — QR Menu for a Real Restaurant

**[English](#english) · [Türkçe](#türkçe)**

<p align="center">
  <img src="docs/screenshots/1-ana-sayfa.jpg" width="200" alt="Home">
  <img src="docs/screenshots/2-pideler.jpg" width="200" alt="Category open">
  <img src="docs/screenshots/3-ingilizce-gunler.jpg" width="200" alt="English, day tags">
  <img src="docs/screenshots/4-dogu-garaji.jpg" width="200" alt="Second branch">
</p>

<p align="center">
  <b>Live:</b>
  <a href="https://kent-menu.kentpidekebap.workers.dev/">Main branch</a> ·
  <a href="https://kent-menu.kentpidekebap.workers.dev/?sube=2">Doğu Garajı branch</a>
</p>

---

## English

A mobile-first QR menu built for **Kent Pide&Kebap**, a real restaurant with two branches. Customers scan a
QR code on the table; the owner updates prices, dishes and photos from his phone. It has been in daily use since
December 2026 and costs **₺0 per month** to run.

> This is a **showcase repository**. It contains the project story, architecture, and a selected part of the
> source code (pure helper modules and their tests). The admin panel, database setup and security policies,
> and the recipe/calorie tooling are kept private because this is a commercial project.

### Features

| For customers | For the restaurant owner |
|---|---|
| Opens instantly from a QR code, no app to install | Password-protected admin mode on the same page |
| Turkish / English, auto-detected from the phone language | Add, edit, delete and reorder categories and dishes |
| Multiple portions and prices per dish | Upload photos (auto-resized from ~1.5 MB to ~110 KB) |
| 14 allergens and calories per dish | "Only on Fridays"-style day tags for daily specials |
| Day tags for dishes served only on certain days | Choose which branch each category appears in |
| Two branches, one site: each QR shows only its branch's menu | Changes are live immediately, no redeploy |
| Smooth accordion, staggered list, tap-to-zoom photos, back-to-top | |
| Respects "reduce motion" accessibility setting | |

### Tech stack and why

| Layer | Choice | Why |
|---|---|---|
| Frontend | Plain HTML, CSS, JavaScript (ES modules) | Small single-page app: no framework, no build step, fast on older phones |
| Data & auth | Supabase (Postgres, Auth, Storage, PostgREST) | Relational data (category → dish → portion), row-level security, free tier |
| Hosting | Cloudflare Workers (static assets) | Free, global CDN, deploys automatically on every `git push` |
| Tests | Node.js built-in `node:test` | Zero dependencies |
| Tooling | Python (Excel recipes → calories, QR codes, backups) | Private |

### Architecture

```mermaid
flowchart LR
  Q["📱 Customer scans QR"] --> CF["Cloudflare<br/>static files"]
  CF --> B["Browser<br/>renders the menu"]
  B -- "1 REST request<br/>(no SDK)" --> DB[("Supabase<br/>Postgres")]
  A["👨‍🍳 Owner"] --> B
  B -- "SDK loaded only on login:<br/>auth, writes, photo upload" --> DB
  DB -- "Row Level Security:<br/>everyone reads, only admin writes" --> DB
```

```mermaid
erDiagram
  categories ||--o{ dishes : contains
  dishes ||--o{ dish_portions : "priced as"
  categories {
    uuid id
    text name
    text name_en
    int sort_order
    smallint_array branches
  }
  dishes {
    uuid id
    text name
    text description
    text_array allergens
    int calories
    smallint_array days
    text image_path
  }
  dish_portions {
    uuid id
    text label
    numeric price
    int sort_order
  }
```

### Engineering highlights

- **Performance:** customers never download the Supabase SDK. The menu is one REST request with nested
  categories → dishes → portions; the SDK is lazy-loaded only when the owner taps "Log in".
- **Atomic saves:** a dish and its portions are written in a single database transaction (a Postgres function),
  so a failed save never leaves a half-written dish.
- **Security:** row-level security policies allow writes only for the admin account; the public key in the
  browser can only read. All user-entered text is HTML-escaped (XSS). Uploads are limited by size and type.
- **Resilience:** 8-second request timeout with a clear message; partial failures (dish saved, photo failed) are
  safe to retry without creating duplicates; failed uploads are cleaned up.
- **Turkish-aware input:** `1.250` is read as 1250 (thousands separator), `450,50` as 450.5.
- **Data from the kitchen:** calories are computed from the chefs' gram-level recipes in Excel, which are the
  single source of truth; a script diffs them against the live menu and generates only the needed SQL.
- **Accessibility:** `aria-expanded`, `lang` attributes, `prefers-reduced-motion`.

### What's in this repository

```
js/lib/       pure helper modules (no DOM, no network) — rendering, price parsing, ordering,
              validation, i18n, allergens, day tags, branches, error messages, image sizing
tests/        69 unit tests for those modules (the private project has 78)
docs/         screenshots
```

Run the tests (Node.js 20+):

```bash
npm test
```

### Development process

- Written test-first where it mattered: e.g. the `1.250` price bug was reproduced by a failing test before
  being fixed.
- Independent code review before launch; every finding fixed and re-tested.
- Verified on real Android and iPhone devices and on mobile data.
- Delivered in about two weeks (24 Nov – 5 Dec 2026), from design document to printed QR stickers.

### Author

**Baran Karaslan**

- GitHub: [github.com/baran-karaslan](https://github.com/baran-karaslan)
- LinkedIn: [linkedin.com/in/barankaraslan](https://www.linkedin.com/in/barankaraslan)
- Email: [baran.th.karaslan@gmail.com](mailto:baran.th.karaslan@gmail.com)

Want a similar menu for your business? Get in touch.

### License

The code in this repository is released under the [MIT License](LICENSE). The restaurant name, logo and menu
content shown in the screenshots belong to Kent Pide&Kebap and are **not** covered by the license.

---

## Türkçe

Gerçek bir lokanta olan **Kent Pide&Kebap** için yapılmış, telefona göre tasarlanmış bir QR menü. Lokantanın iki
şubesi var. Müşteri masadaki QR kodu okutur; lokanta sahibi fiyatları, yemekleri ve fotoğrafları kendi
telefonundan günceller. Aralık 2026'dan beri her gün kullanılıyor ve **aylık maliyeti 0 TL**.

> Bu bir **vitrin deposudur**. Projenin hikâyesi, mimarisi ve kaynak kodun seçilmiş bir bölümü (yardımcı
> modüller ve testleri) burada. Yönetim paneli, veritabanı kurulumu ve güvenlik kuralları ile reçete/kalori
> araçları ticari bir proje olduğu için gizli tutuluyor.

### Özellikler

| Müşteri için | Lokanta sahibi için |
|---|---|
| QR'dan anında açılır, uygulama kurmak gerekmez | Aynı sayfada şifreli yönetim modu |
| Türkçe / İngilizce, telefonun diline göre otomatik | Kategori ve yemek ekleme, düzenleme, silme, sıralama |
| Yemek başına birden çok porsiyon ve fiyat | Fotoğraf yükleme (1,5 MB → ~110 KB otomatik küçültme) |
| 14 alerjen ve kalori bilgisi | "Sadece Cuma" gibi gün etiketleri |
| İki şube, tek site: her QR yalnızca kendi şubesinin menüsünü gösterir | Her kategorinin hangi şubede görüneceğini seçme |
| Yumuşak açılan kategoriler, sırayla gelen yemekler, büyütülebilen fotoğraflar | Değişiklikler anında yayında |
| "Hareketi azalt" erişilebilirlik ayarına uyar | |

### Teknolojiler ve neden seçildiler

| Katman | Seçim | Neden |
|---|---|---|
| Ön yüz | Sade HTML, CSS, JavaScript (ES modülleri) | Küçük tek sayfalık uygulama: framework ve derleme yok, eski telefonlarda bile hızlı |
| Veri ve giriş | Supabase (Postgres, Auth, Storage) | İlişkisel veri (kategori → yemek → porsiyon), satır düzeyi güvenlik, ücretsiz plan |
| Yayın | Cloudflare Workers | Ücretsiz, dünya çapında hızlı, her `git push`'ta kendiliğinden yayınlar |
| Testler | Node.js `node:test` | Hiç bağımlılık yok |
| Araçlar | Python (reçeteden kalori, QR, yedek) | Gizli |

### Öne çıkan mühendislik kararları

- **Hız:** Müşteri Supabase kütüphanesini hiç indirmez; menü tek bir istekle gelir. Kütüphane yalnızca lokanta
  sahibi "Giriş yap"a basınca yüklenir.
- **Tek işlemde kayıt:** Yemek ve porsiyonları tek bir veritabanı işleminde yazılır; yarıda kalan kayıt olmaz.
- **Güvenlik:** Satır düzeyi güvenlik (RLS) ile yazma yalnızca yönetici hesabına açık; tarayıcıdaki anahtar
  yalnızca okuyabilir. Kullanıcının yazdığı her metin HTML'e kaçırılarak basılır (XSS koruması).
- **Dayanıklılık:** 8 saniyelik zaman aşımı ve anlaşılır hata mesajı; yarıda kalan işlemler tekrar denenince
  çift kayıt oluşmaz.
- **Türkçeye uygun girdi:** `1.250` → 1250, `450,50` → 450,5.
- **Mutfaktan gelen veri:** Kaloriler ustaların gram gram yazdığı Excel reçetelerinden hesaplanır; bir betik
  canlı menüyle karşılaştırıp yalnızca gereken değişiklikleri üretir.

### Bu depoda neler var

`js/lib/` içinde DOM'a ve ağa dokunmayan yardımcı modüller, `tests/` içinde bunların 69 testi
(projenin tamamında 78 test var). Çalıştırmak için: `npm test`.

### Geliştirme süreci

- Önemli yerlerde önce test yazıldı: örneğin `1.250` fiyat hatası, düzeltilmeden önce başarısız bir testle
  yeniden üretildi.
- Yayından önce bağımsız kod incelemesi yapıldı; bulguların hepsi düzeltilip yeniden test edildi.
- Gerçek Android ve iPhone cihazlarda, mobil veriyle denendi.
- Tasarım belgesinden basılı QR sticker'lara kadar yaklaşık iki haftada teslim edildi (24 Kasım – 5 Aralık 2026).

### Geliştirici

**Baran Karaslan**

- GitHub: [github.com/baran-karaslan](https://github.com/baran-karaslan)
- LinkedIn: [linkedin.com/in/barankaraslan](https://www.linkedin.com/in/barankaraslan)
- E-posta: [baran.th.karaslan@gmail.com](mailto:baran.th.karaslan@gmail.com)

İşletmeniz için benzer bir menü mü istiyorsunuz? Bana ulaşabilirsiniz.

### Lisans

Bu depodaki kod [MIT Lisansı](LICENSE) ile paylaşılmıştır. Ekran görüntülerindeki lokanta adı, logo ve menü
içeriği Kent Pide&Kebap'a aittir ve lisansa **dahil değildir**.
