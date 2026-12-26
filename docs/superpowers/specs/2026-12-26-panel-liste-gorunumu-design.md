# Yönetim paneli: "Liste" görünümü tasarımı

Durum: 2026-12-26'da onaylandı. Yön 2026-12-26'da üç gezilebilir taslak arasından seçildi: "1. Liste".
Taslak: https://claude.ai/artifact/Mf6ihC4PSmoXgQKJGR9qby (ölçü ve yerleşimde kaynak budur; çeliştikleri yerde bu yazı geçerlidir).

## Amaç
Panelin bilim kurgu görünümü ilk başta zevkliydi, her gün kullanınca yoruyor. Yerine sakin, resmî, ana siteyle aynı dili konuşan bir panel gelecek. Panel açılınca göz doğrudan içeriğe gitmeli.

## Hedefler
- Bilgisayarda da telefonda da günün raporu ve ilk haber ilk ekranda görünür.
- Her sayfa her yerden tek dokunuş uzaktadır.
- Ekranda kendi kendine hareket eden hiçbir şey yoktur.
- Bugün yapılabilen her iş yapılabilir kalır (aşağıdaki "Kalkanlar" dışında).

## Olmaması gerekenler
- Yeni bir benzetme ya da süs (kokpit, defter, gazete vb.).
- Yarım yazı, bildirim aboneliği ya da oturum kaybı.
- Eski görünümün üstüne giydirilmiş ikinci bir görünüm: eski katman tamamen silinir.

## Yaklaşımlar
1. **Görünüm katmanını yenilemek, iş yapan kodu korumak (seçildi).** Kokpit dosyaları silinir, sayfa iskeleti ve stiller yeniden yazılır. Haber, proje, blog, kaynak ve bildirim işlemleri aynı kalır. Orta büyüklükte iş, veri riski düşük.
2. Yalnızca renk ve yazı tipini değiştirmek. En hızlısı, ama yan ekranlar, konsol ve hareket kalır; yoran şeyin çoğu bunlar.
3. Paneli sıfırdan yazmak. En temiz kod, ama taslak kaydı, çakışma koruması ve bildirim gibi oturmuş kısımlar da yeniden sınanmak zorunda kalır.

## Görünüm
- Yazı tipi Instrument Sans; kod alanlarında sistemin eş aralıklı yazısı. Bugünkü üç yazı tipi kalkar.
- Renkler `style.css` ile aynı değerler: zemin, yüzey, çizgi, yazı, ikincil yazı ve tek turkuaz vurgu. Kırmızı yalnızca silme ve hata için.
- Köşeler 5 px, çizgiler 1 px. Gölge yalnızca üstte açılan menü, pencere ve Nova'da.
- Yazılar cümle düzeninde; büyük harfli başlık, `//`, `S·01`, "Sektör" yok. Metin en az 14 px (telefon alt çubuğu 13 px), yazı alanları 16 px, dokunma alanı en az 44 px.
- Gündüz ve gece teması. Tercih siteyle ortak anahtarda (`ony-tema`) tutulur: aynı tarayıcıda site ve panel aynı temadadır. Seçenekler: Gündüz, Gece, Cihaza uy (kayıtlı tercihi siler).
- Hareket: yalnızca kullanıcının başlattığı, 200 ms'yi geçmeyen geçişler; "hareketi azalt" açıksa hiç.

## Yerleşim
**Bilgisayar (820 px üstü):** solda 232 px sabit menü. Üstte ony logosu ve beş sayfa (Haber Ağı'nda okunmamış sayısı). Altta Nova'ya sor, Ayarlar, Müşteri Avı, Siteyi aç, Çıkış yap; hesabın e-postası bunların üstünde. Ortada en çok 860 px genişlikte içerik.

**Telefon:** üstte logo, Nova ve Menü (alttaki bağlantılar burada). Altta beş sayfalık sabit çubuk. Çentik ve alt çizgi boşlukları korunur; klavye açıkken alt çubuk gizlenir.

Sayfa normal biçimde kayar; pencere içinde pencere kaydırma yoktur. Sayfa adresleri (`#haberler`, `#projeler`, `#blog`, `#kaynaklar`, `#bildirimler`) değişmez: bildirimler ve kurulu uygulama bunları açıyor.

## Sayfalar
**Haber Ağı**
- Başlık, altında tek satır: "6 okunmamış, son güncelleme 12 dakika önce". Dört sayaç kutusunun yerini bu satır alır.
- Düğmeler: Yenile, Tümünü okundu say.
- Günün raporu: tarih, başlık ve özet (telefonda en çok dört satır). "Raporun tamamını oku" yerinde açar; tarih seçimiyle eski raporlar okunur. Rapor kapalı gelir, okunmadıysa "Yeni" yazar, açılınca okundu sayılır.
- Türler: Tümü, Haberler, İlanlar, Fırsatlar, Etkinlikler, Kaydedilenler. Yanında arama.
- Süzgeç düğmesi: ilgi alanı, sıralama ve "Yalnızca ilgili" burada açılır. Varsayılandan farklı bir seçim varsa düğmede yazar ("Süzgeç: Flutter").
- Satırda puan, başlık, tür, kaynak, zaman. Dokununca yerinde açılır: özet, eşleşen ilgi alanı, Haberi aç, Kaydet, Nota çevir, Gizle. Aynı anda tek satır açıktır. Açılan kayıt okundu sayılır ve soluklaşır, listeden kaybolmaz; kaydedilmiş bir kayıt açılınca kaydedilmiş kalır.
- Etkinliklerde puan yerine son başvuru günü durur; süzgeç gizlenir.

**Projeler ve Blog:** aynı satır düzeni. Projede kapak görseli, ad, tür, öne çıkan ve yayın durumu, sıralama okları; blogda tür, başlık, durum, tarih. Satıra dokunmak düzenleyiciyi açar. Cihazda kalan blog yedekleri bugünkü gibi listenin üstünde görünür. Düzenleyici formu ve canlı önizleme bilgisayarda yan yana (en çok 1200 px), telefonda alt alta kalır; alanları değişmez. Yazma ekranı yalnızca yeni renk ve yazı tipini alır.

**Kaynaklar ve Bildirimler:** bugünkü bölümler alt alta, aralarında ince çizgi. Tablolar telefonda satır düzenine geçer.

**Bilgi mesajları ve çakışma penceresi** ("başka cihazda değişmiş") aynı metinlerle, yeni görünümde.

**Giriş ekranı:** logo, e-posta, şifre, giriş düğmesi, "Şifremi unuttum". Oturum denetlenirken yalnızca durağan logo görünür.

## Nova
- Kapalı başlar. Geniş ekranda (1180 px üstü) sağda üçüncü sütun, daha darında üstte açılan bölme, telefonda tam ekran. Esc ya da Kapat ile kapanır.
- İçinde konuşma kaydı, dört hazır komut (Durum raporu, Raporu özetle, Öne çıkanlar, Komutlar), yazı alanı ve Konuş düğmesi. Durumu yazıyla söyler: Dinliyor, Düşünüyor, Konuşuyor.
- Sesli komut, Ctrl+Boşluk, "Hey Nova", sesli yanıt ve yapay zekâ bağlantısı aynı kalır.
- "Rengi kırmızı yap" yerine "gece temasına geç" gelir. Bunun için `assistant` fonksiyonundaki `set_color` eylemi `set_theme` ile değişir; değişmezse Nova yapmadığı bir şeyi yaptım der.
- "Sonraki sayfa" ve "Önceki sayfa" menü sırasıyla çalışır.

## Ayarlar
Tema, Nova'nın adı, ses, konuşma hızı, yanıtları sesli oku, "Hey Nova" ve ses efektleri. Ses efektleri herkese kapalı başlar: eski açık kaydı taşınmaz (yeni `sounds` alanı). Ad, hız ve sesli yanıt tercihleri korunur.

## Kalkanlar
Yan ekranlar, sayfa sırasını sürükleyerek değiştirme, genel görünüm, yana kaydırarak sayfa değiştirme, altıgen ve hologram, saat ve durum şeridi, tarama çizgisi, ızgara, açılış animasyonu, renk seçici, "Animasyonlar açık" ayarı, sayaçların sayarak dolması. Merkezdeki eski `cockpit` kaydı kullanılmadan kalır; veritabanı değişmez.

## Uygulama simgesi
Altıgen simgenin yerini ony logosu alır (uygulama simgeleri, sekme simgesi, bildirim rozeti). Ad ve kimlik (`/admin/`) aynı kalır, uygulamayı yeniden kurmak gerekmez; telefonun simgeyi yenilemesi gecikebilir.

## Dosyalar
- Silinir: `space.js`, `space.css`, `hud.css`.
- Yeniden yazılır: `admin.css`, `writer.css`; `index.html` iskeleti.
- Küçülür: `hud.js` yalnızca ayarlar ve tema; `assistant.js` hologram ve konsol kodu olmadan. `sfx.js` kalır.
- Dokunulur: `admin.js` içinde yalnızca satır çizimi, satır açma, rapor kartı, süzgeç ve sayfa başına dönme.
- Dokunulmaz: `draft-sync.js`, `writer-core.js`, `sync.js`, tablolar ve yetki kuralları, `send-push`, `fetch-news`, `fetch-events`, ana site.

## Güvenlik
Yetki bugünkü gibi sunucuda denetlenir. Dışarıdan gelen her metin (haber başlığı, kaynak adı) ekrana yazılmadan önce kaçışlanır; mevcut `esc` ve temizleyici kullanılır.

## Bitti sayılması için
- 390×844 ve 1440×860'ta, iki temada: beş sayfa, iki düzenleyici, yazma ekranı, giriş, Ayarlar ve Nova bakılıp kullanıldı; yana taşma ve konsol hatası yok.
- Rapor ve ilk haber iki boyutta da ilk ekranda.
- Yalnız klavyeyle bütün sayfalara, satırlara ve Nova'ya ulaşılıyor; odak görünüyor; metin kontrastı en az 4,5:1.
- Kaydedilmemiş proje değişikliği varken sayfa değiştirince uyarı çıkıyor; yarım yazı kaybolmuyor.
- Mevcut 12 sınama geçiyor.
- Giriş gerektiren gerçek veriyle son deneme kullanıcıya ait.

## Yayın ve geri dönüş
Eski panel `yedek-2026-12-26-dijital-panel` etiketiyle saklanır. Tek PR; canlıya alma ve `assistant` fonksiyonunun güncellenmesi kullanıcının ayrı onayıyla, birlikte yapılır.

## Kapsam dışı
Müşteri Avı, ana site, yeni özellik, telefon widget'ı. Ayrıca fark edildi: proje düzenleyicisindeki "Kart" önizlemesi, sitede artık bulunmayan eski kart stillerini (`project-grid`, `p-cover`) kullanıyor; ayrı bir iş olarak önerilir.

## Yapana bırakılan
Dosya içi düzen, sınıf adları, süzgecin açılma biçimi, simge çizimleri, telefonda tablo satırlarının ayrıntısı.
