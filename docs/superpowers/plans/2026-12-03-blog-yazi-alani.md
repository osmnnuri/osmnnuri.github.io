# Blog yazı alanı: tasarım ve uygulama planı

**Amaç:** Osman blog yazılarını çoğunlukla telefondan, doğrudan panelde yazar; bilgisayarda aynı taslaktan devam eder. Tek kopya, aktarma yok.

**Durum:** Tasarım 2026-12-03'te onaylandı.

## Yaklaşımlar

- **Doğrudan panelde yazmak (seçildi):** tek kopya, iki cihaz.
- NoteX'ten içe aktarmak: iki kopya ve fazladan adım. İlk sürümde yok.
- NoteX'e "Bloga gönder" eklemek: iki uygulamayı değiştirir. Yok.

## Kısıtlar

- Yapay zekâ yok. Yeni bağımlılık, derleme adımı, veritabanı değişikliği yok. Kodda yeni key ya da adres yok.
- Yalnızca bu belgede yazanlar yapılır. Mevcut blog özellikleri (dosyadan aktarma, ek, kapak, HTML içerik, Nova `new_post`, haberden yazı) çalışmaya devam eder.
- Panelin mevcut görünümü (hud/space değişkenleri, `.btn`, `.seg`) kullanılır. Arayüz metinleri Türkçe.
- `.win` öğeleri `transform` kullanır: içlerindeki `position: fixed` ekrana göre konumlanmaz. Yazma ekranı bunun dışında, `body` altında olmalı.
- iPhone Safari / ana ekrana eklenmiş PWA birincil hedef: yazı alanları en az 16px (otomatik yakınlaştırma olmasın), dokunma hedefleri en az 44px, `safe-area-inset`, klavye konumu `visualViewport` ile.

## Davranış

**Yazma ekranı (tam ekran).** Telefonda (≤760px) bir yazı açılınca doğrudan bu ekran gelir. Masaüstünde "Odak modu" düğmesiyle açılır, Esc ile kapanır. İçinde yalnızca: geri, kayıt durumu, "Yaz / Önizleme / Ayrıntılar" geçişi, başlık, metin, kelime sayısı ve okuma süresi. "Ayrıntılar" mevcut formu (adres, tür, etiket, özet, kapak, dosya, yayınla/sil) gösterir.

**Araç çubuğu.** Telefonda klavyenin hemen üstünde, yatay kayar: geri al, yinele, kalın, italik, başlık, liste, alıntı, bağlantı, görsel. Düğmeye basmak klavyeyi kapatmaz ve seçimi bozmaz. Kalın/italik aç-kapa çalışır.

**Liste sürdürme.** Enter `- `, `* `, `1. `, `> ` satırlarını sürdürür (sayı artar); boş maddede Enter işareti siler.

**Masaüstü.** Ctrl+B, Ctrl+I, Ctrl+K, Ctrl+S (kaydet), bul-değiştir (düğme ve Ctrl+H). Tab ile kelime tamamlama: kaynak yazarın kendi yazıları ve küçük bir yaygın Türkçe kelime listesi, en az 3 harf sonra; öneri yoksa Tab normal çalışır, Esc öneriyi kapatır. Dokunmatik ekranda öneri yok.

**Otomatik kayıt.** Yalnızca taslaklar, yazmayı bıraktıktan 2 sn sonra ve sayfa gizlenince sunucuya yazılır. Yayındaki yazı yalnızca "Güncelle" ile değişir; arada metin cihazda yedeklenir. Boş yazı kaydedilmez. Başlık yoksa "Başlıksız yazı" ve benzersiz `taslak-…` adresi kullanılır; elle değiştirilmediyse adres yayınlanana kadar başlığı izler. Kayıtlar sırayla yürür (çift kayıt oluşmaz); kayıt sürerken yazılanlar kaybolmaz ve bir sonraki kayda kalır.

**Cihaz yedeği.** Her değişiklik `localStorage`'a yazılır, sunucu kaydı başarılı olunca silinir. Bağlantı gelince (`online`) yeniden denenir. Yazı açılınca gönderilmemiş yedek varsa geri yükleme sorulur; hiç kaydedilememiş yeni yazı yedeği de blog listesinden geri alınabilir.

**Çakışma.** Güncelleme, açılıştaki `updated_at` hâlâ aynıysa yapılır. Değilse üzerine yazılmaz; "Diğer cihazdakini aç" ve "Buradakini kaydet" seçenekleri sunulur. Seçilene kadar otomatik kayıt durur. Silinmiş yazıda anlaşılır bir hata verilir.

**Blog sayfası notu** (`blog/index.html`, başlık altında, mevcut açıklamanın yanında):

> Burası biraz günlüğüm gibi. Kişisel düşüncelerimi, karşılıklı sohbet ediyormuşuz gibi samimi bir dille anlatıyorum. Çayını kahveni al, gel.

## Görevler

### 1. Saf metin işlevleri
- Oluştur: `admin/writer-core.js` (DOM'suz ES modülü), test: `tests/writer-core.test.mjs` (`node --test`).
- Arayüz: `{value, start, end}` alıp aynısını döndüren `toggleWrap(state, marker)`, `toggleLinePrefix(state, prefix)`, `continueList(state)` (yapılacak iş yoksa `null`); `countWords(text)`; `buildIndex(texts)`; `suggest(prefix, index)` → kalan harfler ya da `""`; `replaceAll(text, find, to)` → `{text, count}`.
- [ ] Önce testler: sarma/çözme, boş seçim, madde artışı, boş maddeden çıkış, Türkçe İ/ı büyük-küçük harf, özel karakterli bul-değiştir (`$&`, `.`), boş arama. Sonra kod.

### 2. Yazma ekranı, araç çubuğu, masaüstü kolaylıkları
- Oluştur: `admin/writer.js`, `admin/writer.css`. Değiştir: `admin/index.html`, `admin/admin.js` (yalnızca blog bölümü).

### 3. Otomatik kayıt, yedek, çakışma
- Değiştir: `admin/admin.js` blog bölümü ya da ayrı `admin/draft-sync.js`.

### 4. Blog notu
- Değiştir: `blog/index.html`, `style.css`; `style.css?v=` sürümünü artır.

### Gözden geçirme odağı
1. Kayıt sürerken yazmaya devam etmek: son harfler kaybolmaz.
2. Yeni yazıda iki hızlı kayıt: tek satır oluşur.
3. Yazı kaydedilirken başka yazıya geçmek: yanıt yanlış yazıya uygulanmaz.
4. HTML içerikli (Word'den gelen) yazı: Markdown araçları gövdeyi bozmaz.
5. Yayındaki yazıyı düzenlerken uygulamadan çıkmak: yayındaki metin değişmez, yedek geri gelir.
