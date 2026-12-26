const projectData = { // Statik yedek: veritabanına ulaşılamazsa kullanılır
    'izeka': {
        title: 'IZeka Mobil Eğitim Uygulaması',
        content: `
            <img src="görseller/IZeka/proje_kapak.webp" alt="IZeka Görsel">
            <p><strong>IZeka</strong>, ekibimle birlikte geliştirdiğimiz oyunlaştırılmış bir mobil eğitim platformudur.</p>
            <p>Uygulama, INUFEST kapsamında sunulmuş ve büyük ilgi görmüştür.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin & Android Studio</li>
                <li>Local Database</li>
                <li>XML Layout Tasarımı</li>
            </ul>
        `
    },

    'cafe': {
        title: 'Müşteri - Garson Sipariş Arayüzü',
        content: `
            <div class="image-row wide"><img src="görseller/Kafe/garson_paneli.webp" alt="Garson Paneli"></div>
            <p><strong>Garson Paneli:</strong> Masaların durumu ve gelen siparişler anlık olarak takip edilebilir.</p>
            
            <div class="image-row wide"><img src="görseller/Kafe/musteri_paneli.webp" alt="Restoran Menüsü"></div>
            <p><strong>Müşteri Paneli:</strong> Müşteri ürünleri tercihine göre düzenleyebilir (malzeme ekleyip çıkarabilir), siparişini verebilir ve hesabı masasına isteyebilir.</p>
            
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>HTML5 & CSS3</li>
                <li>Cursor AI Destekli Geliştirme</li>
            </ul>
        `
    },

    'YemekKitabi': {
        title: 'Yemek Kitabı Android Mobil Uygulaması',
        content: `
            <img src="görseller/yemekkitabi/yemekkitabi.webp" alt="Yemek Kitabı">
            <p><strong>Yemek Kitabı</strong>, istediğiniz yemekleri isim, tarif/malzeme ve görsel olarak cihazınıza kaydedebildiğiniz temel bir Kotlin çalışmasıdır.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Oyun Motoru (OOP)</li>
            </ul>
        `
    },

    'wordgame': {
        title: 'Kelime Oyunu Mobil Uygulaması',
        content: ` 
            <img src="görseller/kelimeoyunu/kelimeoyunu.webp" alt="Kelime Oyunu">
            <p><strong>Kelime Oyunu</strong>, çeşitli kategorilerdeki kelimeleri tahmin etmeye çalıştığınız temel bir Kotlin çalışmasıdır.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Local Database & Room Yapısı</li>
            </ul>
        `
    },

    'BlackJack': {
        title: 'BlackJack Android Mobil Uygulaması',
        content: `
            <div class="image-row">
                <img src="görseller/blackjack/blackjackmain.webp" alt="BlackJack Giriş Ekranı">
                <img src="görseller/blackjack/blackjackmasa.webp" alt="BlackJack Oyun Masası">
            </div>
            <p><strong>BlackJack</strong>, klasik blackjack mantığını mobil cihazlara taşıyan temel bir Android uygulamasıdır.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Android Studio</li>
            </ul>
        `
    },

    'notehub': {
        title: 'NoteHub Android Mobil Uygulaması',
        content: ` 
            <p><strong>NoteHub</strong>; aktivitelerinizi, planlarınızı ve programlarınızı başlık-detay (title - content) olarak kaydetmenizi sağlayan bir Kotlin çalışmasıdır.</p>
            <div class="image-row">
                <img src="görseller/noteHub/notehubmain.webp" alt="NoteHub Ana Ekran">
                <img src="görseller/noteHub/notehubdelete.webp" alt="NoteHub Görev Silme">
            </div>
            <p>Ayrıca <strong>NoteHub</strong>'da eklenmiş görevleri sola kaydırarak silebilirsiniz.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Local Database & Room Yapısı</li>
                <li>RecyclerView</li>
                <li>AI ile Görsel Oluşturma</li>
            </ul>
        `
    },
    
    'cardwars': {
        title: 'Kart Savaşları Mobil Oyunu',
        content: ` 
            <p><strong>Kart Savaşları</strong>, yapay zekâ rakibe karşı çevrimdışı oynanan, strateji üzerine kurulu sıra tabanlı bir mobil oyun çalışmasıdır.
            Oyunun Flutter ile baştan yazılan yeni sürümü için <a href="#projects" onclick="openProject('AetherWorld'); return false;">Aether World Card Wars (v2.0)</a> projesine göz atın.</p>
            <div class="image-row">
                <img src="görseller/cardwars/cardwars_menu.webp" alt="Kart Savaşları Menü">
                <img src="görseller/cardwars/cardwars_game.webp" alt="Kart Savaşları Oyun Ekranı">
            </div>
            <p>
                <strong>Kart Savaşları</strong>'nda arenaya çıktığınızda size 3 kart verilir ve bu kartları kullanarak çeşitli stratejilerle rakibinizi alt etmeye çalışırsınız.
                Kartlar kullanıldıkça değişir; temel kartların (saldırı, savunma) yanı sıra özel etkilere sahip kartlar da bulunur.
                Oyuncu ve yapay zekâ 30 canla başlar; saldırı 6 hasar verir, savunma 5 kalkan ekler, sersemletme rakibi bir tur durdurur.
                Rakip, canı azaldıkça savunmaya ağırlık veren olasılıklı bir yapay zekâdır. Bu demo (v1.0), oyunun v2.0 sürümünün temelini oluşturdu.
            </p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Local Database & Room Yapısı</li>
                <li>ViewBinding</li>
                <li>AI ile Görsel Oluşturma</li>
                <li>AI ile Hata Ayıklama</li>
                <li>Katman Mimarisi</li>
                <li>Fragment</li>
                <li>Navigation</li>
            </ul>
        `
    },
    'MangaApp': {
        title: 'TrendManga Android Mobil Uygulaması',
        content: `
            <div class="image-row">
                <img src="görseller/mangaApp/mangaapp1.webp" alt="MangaApp1">
                <img src="görseller/mangaApp/mangaapp2.webp" alt="MangaApp2">
                <img src="görseller/mangaApp/mangaapp3.webp" alt="MangaApp3">
            </div>
            <p><strong>TrendManga</strong>, dünya genelinde yayınlanan mangaları isim ve puanlarıyla listeleyen bir Android uygulamasıdır.
            Bu projeyle birlikte modern "Compose" yapısı hakkında genel bir çalışma yapmış bulunmaktayım. Bu gibi projelerle güncel gelişmeleri ve teknolojileri kullanarak kendimi geliştirmeye devam edeceğim.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Android Studio</li>
                <li>Compose</li>
                <li>API</li>
                <li>Room, Local DB</li>
            </ul>
        `
    },
        'DevTrack': {
        title: 'DevTrack Android Mobil Uygulaması',
        content: `
            <div class="image-row">
                <img src="görseller/devTrack/devTrack_mainScreen.webp" alt="devtrack1">
                <img src="görseller/devTrack/devTrack_addPorject.webp" alt="devtrack2">
                <img src="görseller/devTrack/devTrack_projectdetail.webp" alt="devtrack3">
            </div>
            <p><strong>DevTrack</strong>, geliştiriciler için tasarlanmış olmakla birlikte genel kullanıcı kitlesine de hitap eden bir planlayıcı uygulamasıdır.
            Bu uygulamada amaç; çalışmaları düzenli ve sistematik olarak ilerletmek, ilerlemeleri arşiv halinde kaydedip bir kayıt tutmak ve kullanıcıların çalışmaları üzerinde 
            daha kontrol sahibi olmalarını sağlamaktır. Bu projeyle birlikte modern "Compose" teknolojisi hakkında daha fazla pratik yaparak yapay zekayı da projelerimde daha etkili kullanma yollarını öğrenmiş oldum.</p>

            <img src="görseller/devTrack/devTrack_archive.webp" alt="devtrack4">

            <p>Görsellerde görüldüğü üzere uygulama içerisinde eklenen projeler belirlenen görevlerin tamamlanmasına bağlı olarak ilerleme kaydeder ve ilerleme %100'e ulaştığında 
            kullanıcı projeyi "Tamamlandı" olarak işaretleyerek arşive gönderebilir. Arşivlenen projelerde tekrar ekleme yapılarak projelerin sürekli olarak geliştirilebilmesine olanak tanır.</p>
            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Kotlin</li>
                <li>Android Studio</li>
                <li>Compose</li>
                <li>AI</li>
                <li>Room, Local DB</li>
                <li>Firebase</li>
            </ul>
        `
    },
        'Yasarlar24': {
    title: 'Yaşarlar 24 Manitou Kiralama Web Sitesi',
    content: `
        <img src="görseller/yasarlar24/yasarlar24anasayfa.webp" alt="Yaşarlar 24 Ana Sayfa">

        <p>
            <strong>YAŞARLAR 24 Manitou Kiralama</strong>, İstanbul Anadolu Yakası'nda
            operatörlü Manitou hizmeti sunan gerçek bir işletme için geliştirilmiş
            <strong>modern ve mobil uyumlu bir kurumsal web sitesidir.</strong>
        </p>

        <p>
            Projede işletmenin hizmetlerini, çalışma bölgelerini ve fiyatlandırma
            bilgilerini ziyaretçilere <strong>sade, anlaşılır ve profesyonel</strong>
            bir şekilde sunmak amaçlanmıştır. Web sitesinde
            <strong>hizmet tanıtımı, bölge bazlı fiyat bilgileri, çalışma galerisi,
            müşteri yorumları ve hızlı iletişim</strong> gibi özellikler bulunmaktadır.
        </p>

        <div class="image-row wide">
            <img src="görseller/yasarlar24/yasarlar24yorumlar.webp" alt="Yaşarlar 24 Yorumlar">
            <img src="görseller/yasarlar24/yasarlar24iletisim.webp" alt="Yaşarlar 24 İletişim">
        </div>

        <p>
            Bu proje sayesinde gerçek bir işletmenin dijital ortamda
            <strong>daha profesyonel şekilde temsil edilmesini</strong> sağlarken;
            <strong>responsive web tasarımı, SEO optimizasyonu, Firebase Hosting,
            domain yönetimi ve Google Search Console</strong> gibi konularda
            pratik deneyim kazandım.
        </p>

        <h3>Kullanılan Teknolojiler</h3>

        <ul class="tech-list">
            <li>HTML ve CSS</li>
            <li>Visual Studio Code</li>
            <li>SSL</li>
            <li>AI</li>
            <li>Firebase Hosting</li>
            <li>Firebase</li>
            <li>Responsive</li>
            <li>JavaScript</li>
        </ul>
    `
},
    'KampusIkizi': {
        title: 'Kampüs İkizi: İnönü Üniversitesi 3B Dijital İkizi',
        content: `
            <p>
                <strong>Kampüs İkizi</strong>, İnönü Üniversitesi yerleşkesini telefonda ve tarayıcıda gezilebilen üç boyutlu bir dijital ikize
                dönüştüren simülasyon uygulamasıdır. COP31 kapsamındaki yeşil üniversite önerimiz için ekipçe geliştirdiğimiz bir prototiptir;
                projede yönetici ve geliştirici olarak çalışıyorum.
            </p>

            <div class="image-row wide">
                <img src="görseller/kampusIkizi/06-masaustu-genel.webp" alt="Kampüs İkizi, yerleşkenin tamamını gösteren üç boyutlu harita" loading="lazy">
            </div>

            <h3>Problem</h3>
            <p>
                Bir kampüsün enerjisi, suyu, atığı ve bakım giderleri ayrı tablolarda durduğunda, bir yatırımın bütüne etkisini görmek zorlaşıyor.
                Amacımız kampüsü tek bir harita üzerinde göstermek ve "bu bütçeyi nereye harcarsak karbon ve gider ne olur?" sorusunu
                denenebilir hale getirmekti.
            </p>

            <h3>Ürettiğimiz Çözüm</h3>
            <ul class="feature-list">
                <li><strong>Üç boyutlu kampüs:</strong> Binalar, yollar, Pembe Yol, otoparklar ve yaklaşık 38 bin ağaç ve çalı, gerçek arazi yükseltisinin üzerinde duruyor. Model, OpenStreetMap verisinden Python ve Blender ile üretildi.</li>
                <li><strong>5 yıllık simülasyon:</strong> Kullanıcı yıllık bütçeyi 43 binaya, yollara ve kampüs projelerine dağıtıyor; değer, memnuniyet ve karbon salımının nasıl değiştiğini görüyor.</li>
                <li><strong>Gerçek güneş, değişen hava:</strong> Işık ve gölgeler güneşin o saatteki konumuna göre hesaplanıyor. Yağış dış mekân işlerini durduruyor, gece olunca pencereler yanıyor.</li>
                <li><strong>Telefon ve tarayıcı:</strong> Aynı kod Android'de ve web'de çalışıyor. Arayüz Türkçe ve İngilizce.</li>
            </ul>

            <h3>Öne Çıkan Özellikler</h3>

            <p><strong>Kampüste gezinme:</strong> Fakülte, yurt ve kafeler aranabiliyor; harita döndürülüp yakınlaştırılabiliyor. Cephe durumu ve karbon yoğunluğu ayrı katmanlar olarak açılıyor.</p>
            <div class="image-row wide">
                <img src="görseller/kampusIkizi/07-masaustu-pembe-yol.webp" alt="Kampüs İkizi, Pembe Yol çevresi ve fakülte binaları" loading="lazy">
            </div>

            <p><strong>Bina kartı ve sürdürülebilirlik:</strong> Her binanın elektrik, doğalgaz, su ve karbon değeri ayrı görünüyor; ısı yalıtımı, ısı pompası, güneş paneli gibi işler buradan başlatılıyor. Güneş santrali, elektrikli ring ve Sıfır Atık merkezi gibi kampüs projeleri ayrı bir ekranda.</p>
            <div class="image-row">
                <img src="görseller/kampusIkizi/04-bina-karti.webp" alt="Kampüs İkizi, Kütüphane binasının gider ve karbon kartı" loading="lazy">
                <img src="görseller/kampusIkizi/03-surdurulebilirlik.webp" alt="Kampüs İkizi, karbon salımı ve kampüs projeleri" loading="lazy">
            </div>

            <p><strong>Senaryolar ve politika paneli:</strong> Net sıfır yolu, kısıtlı bütçe ve Sıfır Atık senaryoları hedeflerle oynanıyor. Sonuçlar SKA, ESG ve COP31 başlıklarında karşılaştırılıyor, politika önerisi raporu PDF olarak alınıyor.</p>
            <div class="image-row">
                <img src="görseller/kampusIkizi/05-politika-paneli.webp" alt="Kampüs İkizi, politika paneli ve SKA göstergeleri" loading="lazy">
                <img src="görseller/kampusIkizi/02-gece.webp" alt="Kampüs İkizi, gece modunda kampüs" loading="lazy">
            </div>

            <p><strong>Performans ve testler:</strong> Uzaktaki binalar ve ağaçlar sade modellerle çizilir, cihaz zorlanırsa çözünürlük kendiliğinden düşer. Simülasyon çekirdeği arayüzden bağımsız Dart ile yazıldı; projede 73 otomatik test var.</p>
            <div class="image-row wide">
                <img src="görseller/kampusIkizi/08-masaustu-tip-merkezi-gece.webp" alt="Kampüs İkizi, Turgut Özal Tıp Merkezi çevresi gece modunda" loading="lazy">
            </div>

            <p><strong>Verinin sınırı:</strong> Bina giderleri, ulaşım ve atık değerleri temsilîdir; kampüsten canlı sensör verisi henüz alınmıyor. Harita verisi © OpenStreetMap katkıda bulunanlar; ağaç yükseklikleri Meta ve WRI (CC BY 4.0).</p>

            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Flutter</li>
                <li>Dart</li>
                <li>MapLibre GL</li>
                <li>WebGL</li>
                <li>JavaScript</li>
                <li>Python</li>
                <li>Blender</li>
                <li>OpenStreetMap</li>
            </ul>
        `
    },
    'FinansDefteri': {
        title: 'Finans Defteri Mobil Uygulaması',
        content: `
            <p>
                <strong>Finans Defteri</strong>; kişisel gelir-gider takibini, sesle, ekran görüntüsüyle ya da elle kaydı,
                bütçe, rapor ve dövizi tek arayüzde bir araya getiren bir mobil uygulama çalışmasıdır.
            </p>

            <div class="image-row">
                <img src="görseller/finansDefteri/04-ana-ekran.webp" alt="Finans Defteri Ana Sayfa">
                <img src="görseller/finansDefteri/13-koyu-ana-ekran.webp" alt="Finans Defteri Ana Sayfa (Karanlık Tema)">
            </div>

            <h3>Problem</h3>
            <p>
                Harcama takip uygulamalarının çoğu her işlemi elle girmeyi gerektiriyor; sonuç olarak kullanıcı kayıt tutmayı bırakıyor.
                Bu projede amacım kayıt girmeyi olabildiğince zahmetsiz hale getirmek ve ay sonunda paranın nereye gittiğini
                tek bakışta görebilmeyi sağlamaktı.
            </p>

            <h3>Ürettiğim Çözüm: Finans Defteri Ne Yapıyor?</h3>
            <p>Finans Defteri'nde bir işlem üç yoldan eklenebiliyor:</p>
            <ul class="feature-list">
                <li><strong>Sesle:</strong> "Markete 150 lira harcadım" demek yeterli; tutar, kategori ve tarih cümleden çıkarılıyor ve kullanıcı onayıyla kaydediliyor.</li>
                <li><strong>Ekran görüntüsüyle:</strong> Banka uygulamasındaki "İşlem Geçmişi / Hesap Hareketleri" ekran görüntüsü uygulamaya yükleniyor; işlemler cihaz üzerinde okunup gelir/gider olarak listeleniyor ve kullanıcı onayıyla kaydediliyor.</li>
                <li><strong>Elle:</strong> Tutar, kategori ve tarih bilgilerini kullanıcı kendisi girer ve kayıt manuel olarak eklenir.</li>
            </ul>

            <div class="image-row">
                <img src="görseller/finansDefteri/10-islemler.webp" alt="Finans Defteri İşlemler">
                <img src="görseller/finansDefteri/11-gider-ekle.webp" alt="Finans Defteri Gider Ekle">
                <img src="görseller/finansDefteri/03-tanitim.webp" alt="Finans Defteri Tanıtım">
            </div>

            <h3>Öne Çıkan Özellikler</h3>

            <p><strong>Aylık rapor ve PDF:</strong> Gelir, gider, net birikim, tasarruf oranı ve kategori bazlı gider dağılımı. Rapor tek dokunuşla PDF olarak kaydediliyor.</p>
            <div class="image-row">
                <img src="görseller/finansDefteri/05-rapor.webp" alt="Finans Defteri Rapor Ekranı">
                <img src="görseller/finansDefteri/06-rapor-kategoriler.webp" alt="Finans Defteri Kategori Ekranı">
            </div>

            <p><strong>Bütçe ve hatırlatıcılar:</strong> Kategori bazlı aylık limitler, limite yaklaşınca uyarı; kira, fatura gibi tekrarlayan ödemeler için takvimli hatırlatıcılar.</p>
            <div class="image-row">
                <img src="görseller/finansDefteri/07-butce.webp" alt="Finans Defteri Bütçe Ekranı">
                <img src="görseller/finansDefteri/08-hatirlaticilar.webp" alt="Finans Defteri Hatırlatıcı Ekranı">
            </div>

            <p><strong>Döviz ve altın:</strong> Türkiye Cumhuriyet Merkez Bankası (TCMB) kurları, gram altın ve gümüş fiyatları, kur çeviricisi.</p>
            <img src="görseller/finansDefteri/09-doviz.webp" alt="Finans Defteri Döviz Ekranı">

            <p><strong>Çevrimdışı çalışma:</strong> İnternet yokken girilen kayıtlar cihazda bekliyor, bağlantı gelince kendiliğinden eşitleniyor.</p>

            <p><strong>Güvenlik:</strong> E-posta doğrulamalı hesap, cihazda PIN kilidi, her kullanıcının yalnızca kendi verisine erişebildiği sunucu kuralları.</p>
            <div class="image-row">
                <img src="görseller/finansDefteri/01-giris.webp" alt="Finans Defteri Giriş Ekranı">
                <img src="görseller/finansDefteri/02-pin.webp" alt="Finans Defteri PIN Ekranı">
            </div>

            <p><strong>Kişiselleştirme:</strong> Açık/koyu tema, Türkçe/İngilizce ve ayarlanabilir yazı boyutu.</p>
            <div class="image-row">
                <img src="görseller/finansDefteri/12-ayarlar.webp" alt="Finans Defteri Ayarlar Ekranı">
                <img src="görseller/finansDefteri/14-koyu-rapor.webp" alt="Finans Defteri Koyu Rapor Ekranı">
            </div>

            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Flutter Dart</li>
                <li>Visual Studio Code</li>
                <li>Firebase</li>
                <li>AI</li>
                <li>Firestore</li>
                <li>PWA</li>
                <li>REST API</li>
            </ul>
        `
    },
    'AetherWorld': {
        title: 'Aether World Card Wars (v2.0)',
        content: `
            <p>
                <strong>Aether World Card Wars</strong>; desteni kurup ekipmanını kuşandığın, yapay zekâya ya da arkadaşına karşı oynanan,
                sıra tabanlı ve taktik ağırlıklı bir kart savaşı oyunudur. İlk hâli Kotlin ile yazdığım üç kartlık
                <a href="#projects" onclick="openProject('cardwars'); return false;">Kart Savaşları (v1.0)</a> demosuydu; v2.0'da oyunu Flutter ile
                sıfırdan yeniden yazdım ve kapsamını büyük ölçüde genişlettim.
            </p>

            <div class="image-row">
                <img src="görseller/aetherWorld/01-giris.webp" alt="Aether World giriş ekranı">
                <img src="görseller/aetherWorld/02-ana-menu.webp" alt="Aether World ana menü">
            </div>

            <h3>Oyun Konsepti</h3>
            <p>
                Oyuncu kartlarından 8 kartlık bir deste kurar. Savaşta elde her zaman 4 kart bulunur; oynanan kartın yerine desteden yenisi gelir
                ve 8 kart dönüşümlü kullanılır. Her turda hem eldeki hem sıradaki kartları düşünüp MP'yi hangi karta harcayacağına karar vermek gerekir.
            </p>
            <div class="image-row">
                <img src="görseller/aetherWorld/04-savas.webp" alt="Aether World savaş ekranı">
                <img src="görseller/aetherWorld/05-gunluk-giris.webp" alt="Aether World günlük giriş ödülleri">
            </div>

            <h3>Öne Çıkan Özellikler</h3>
            <ul class="feature-list">
                <li><strong>Kart sistemi:</strong> Beceri, büyü ve pasif kartlar; MP maliyeti, şarj süresi, geri tepme ve savunma mekanikleri; D'den EX/LG'ye uzanan rank sistemi.</li>
                <li><strong>Ekipman ve efsun:</strong> Kask, göğüslük, pantolon, bot, el ve kolye slotları; eşyalar can, savunma ve güç verir, set etkileri taşır ve yeni kartların kilidini açar. Eşyalar Mana Taşı ile efsunlanır; başarı şansı sunucuda, güce ve Demircilik seviyesine göre hesaplanır.</li>
                <li><strong>Yapay zekâ rakip:</strong> Her turda olası hamleleri puanlayıp en iyisini seçer; gerektiğinde güçlü bir kart için MP biriktirir.</li>
                <li><strong>Hikâye modu:</strong> Baştan sona bir senaryoyu izleyen 100 bölüm; 56'sı savaş, kalanı okunan anlatı. İlerledikçe yeni kart ve eşyalar açılır, her bölümün ne kazandırdığı Kazanımlar listesinde görünür.</li>
                <li><strong>Yan hikâyeler:</strong> Ana hikâyeden ayrı ilerleyen, seçimlere göre dallanan ve her biri üç farklı sonla biten görevler.</li>
                <li><strong>Günlük oyun döngüsü:</strong> Seri ödüllü günlük giriş, şans çarkı, her gün değişen Günün Fırsatı ve günlük puan sınırı olan antrenman mini oyunları.</li>
                <li><strong>Sosyal:</strong> Arkadaş arama ve ekleme, oda koduyla çevrimiçi savaş ve savaş içi emojiler.</li>
                <li><strong>Görsel ve ses:</strong> Mor, kırmızı ve siyah tonlarında katmanlı arayüz; rütbeye göre değişen kart tasarımları, her seviyeye özel 3D sandık animasyonları, gerçek kayıtlı savaş sesleri ve retro müzik.</li>
                <li><strong>Çoklu dil:</strong> Türkçe, İngilizce ve Çince arayüz.</li>
                <li><strong>Yönetim paneli:</strong> Etki kurucusuyla kart düzenleme, denge ölçümü, oyuncu yönetimi, bildirimler, etkinlikler, raporlar, güncelleme notları ve geri alma; içerik uygulamayı güncellemeden sunucudan değiştirilebiliyor.</li>
            </ul>
            <div class="image-row">
                <img src="görseller/aetherWorld/03-hikaye-modu.webp" alt="Aether World hikâye modu bölümleri">
                <img src="görseller/aetherWorld/06-envanter.webp" alt="Aether World envanter ve ekipman">
                <img src="görseller/aetherWorld/07-deste.webp" alt="Aether World deste yuvaları ve kartlar">
            </div>

            <h3>Neden Kotlin'den Flutter'a?</h3>
            <p>
                Tek kod tabanıyla Android, iOS, web (PWA) ve masaüstü için derleme yapabilmek; oyunu herhangi bir mağazaya bağlı kalmadan
                tarayıcıdan açılabilir ve ana ekrana eklenebilir hâle getirmek için.
            </p>

            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Flutter Dart</li>
                <li>Node.js (sunucusuz API)</li>
                <li>Zod</li>
                <li>Firebase</li>
                <li>Vercel</li>
                <li>Netlify (API vekil sunucusu)</li>
                <li>PWA</li>
                <li>Çoklu dil (i18n)</li>
                <li>AI ile Görsel Oluşturma</li>
            </ul>
        `
    },
    'DersAsistanim': {
        title: 'DersAsistanım: Maskotlu Ders Çalışma Asistanı',
        content: `
            <p>
                <strong>DersAsistanım</strong>; ilkokul, ortaokul (LGS) ve lise (YKS) öğrencilerinin ders çalışmayı planlamasına,
                takip etmesine ve sürdürmesine yardım eden, maskotlu bir asistanı olan web uygulamasıdır (PWA). Telefonda
                "Ana ekrana ekle" ile uygulama gibi kurulur ve internetsiz çalışır. Öğrenci hesabının yanında öğretmen ve veli
                hesapları da var; veri önce cihazda tutulur, hesapla buluta eşitlenir.
            </p>

            <div class="image-row">
                <img src="görseller/dersAsistanim/01-ana-sayfa.webp" alt="DersAsistanım ana sayfa ve maskot asistan">
                <img src="görseller/dersAsistanim/02-ogretmenden.webp" alt="DersAsistanım öğretmenden duyuru, ödev ve günün özeti">
            </div>

            <h3>Problem</h3>
            <p>
                Öğrenciler için ders çalışmanın en zor kısmı çoğu zaman başlamak ve devam ettirmek. Planlama uygulamaları
                öğrenciden her şeyi kendisinin kurmasını bekliyor; bir süre sonra uygulama bırakılıyor. Öğretmen ve veli ise
                öğrencinin evde ne kadar çalıştığını göremiyor. Amacım baskı kurmadan küçük adımlarla çalışmaya yönlendiren,
                planı öğrencinin yerine hazırlayan ve öğretmenle veliyi aynı tabloya baktıran bir asistan yapmaktı.
            </p>

            <h3>Ürettiğim Çözüm</h3>
            <ul class="feature-list">
                <li><strong>Maskot asistan:</strong> Günün durumuna (süren oturum, saat, ruh hali, bekleyen yanlışlar, plan) bakıp ne yapılacağını öneren kural tabanlı bir asistan. Hızlı mesajlar ve Türkçe serbest yazıyla konuşulabiliyor; 8 maskot arasından seçiliyor.</li>
                <li><strong>Akıllı program:</strong> Öğrenci okul ve koçluk ders programını tablo olarak girer; uygulama o gün işlenen derslerin tekrarını, ertesi günün derslerine hazırlığı ve hafta sonu soru çözümünü haftaya kendisi yerleştirir.</li>
                <li><strong>Üç hesap türü:</strong> Öğrenci kendisi kaydolur; öğretmen hesabını okul yöneticisi yönetim panelinden açar; veli kendisi kaydolup çocuğunun 6 haneli koduyla bağlanır.</li>
                <li><strong>Önce çevrimdışı, sonra bulut:</strong> Uygulama internetsiz çalışır; bağlantı gelince veri Supabase'e (PostgreSQL, satır düzeyi güvenlik) eşitlenir.</li>
            </ul>

            <div class="image-row">
                <img src="görseller/dersAsistanim/04-akilli-program.webp" alt="DersAsistanım akıllı program ve derslerim">
                <img src="görseller/dersAsistanim/05-ders-programi.webp" alt="DersAsistanım okul ders programı tablosu">
                <img src="görseller/dersAsistanim/03-haftalik-plan.webp" alt="DersAsistanım haftalık plan">
            </div>

            <h3>Öne Çıkan Özellikler</h3>

            <p><strong>Kronometre, yanlış defteri ve gelişim:</strong> Hedef süreli çalışma oturumları; fotoğraflı yanlış sorular için 2 → 3 → 7 → 14 günlük aralıklı tekrar; haftalık süre, ders bazında dağılım ve 6 haftalık doğruluk grafikleri.</p>
            <div class="image-row">
                <img src="görseller/dersAsistanim/06-kronometre.webp" alt="DersAsistanım kronometre">
                <img src="görseller/dersAsistanim/07-yanlis-defteri.webp" alt="DersAsistanım yanlış defteri">
                <img src="görseller/dersAsistanim/08-gelisim.webp" alt="DersAsistanım gelişim grafikleri">
            </div>

            <p><strong>Lise ve YKS:</strong> Lise öğrencisinde arayüz değişir: YKS geri sayımı, TYT/AYT puan hesaplayıcı (alan seçimi ve OBP katkısıyla), deneme sınavı kaydı ve net gelişimi grafiği, ders ders TYT/AYT konu takibi.</p>
            <div class="image-row">
                <img src="görseller/dersAsistanim/11-yks-sayaci.webp" alt="DersAsistanım YKS geri sayımı">
                <img src="görseller/dersAsistanim/12-yks-puan.webp" alt="DersAsistanım YKS puan hesaplayıcı">
            </div>
            <div class="image-row">
                <img src="görseller/dersAsistanim/13-denemeler.webp" alt="DersAsistanım denemelerim ve net gelişimi">
                <img src="görseller/dersAsistanim/14-konu-takibi.webp" alt="DersAsistanım konu takibi">
            </div>

            <p><strong>Öğretmen ve veli:</strong> Öğretmen, koduyla bağlanan öğrencilerinin çalışmasını görür, ödev verir ve duyuru yapar. Veli, çocuğunun çalışmalarını, planını, yanlış defterini, ders programlarını ve ödevlerini salt okunur raporda izler. Bir öğrencinin aynı anda bir öğretmeni ve birden çok velisi olabilir.</p>
            <div class="image-row">
                <img src="görseller/dersAsistanim/15-ogretmen-paneli.webp" alt="DersAsistanım öğretmen paneli">
                <img src="görseller/dersAsistanim/16-veli-raporu.webp" alt="DersAsistanım öğrenci raporu">
            </div>

            <p><strong>Kişiselleştirme:</strong> 8 maskot ve ikisi koyu olmak üzere 10 renk teması; maskotun kendi sesiyle gönderdiği, uzun süre girilmeyince "Neredesin?" diye soran nazik hatırlatmalar.</p>
            <div class="image-row">
                <img src="görseller/dersAsistanim/09-maskot-tema.webp" alt="DersAsistanım maskot ve tema seçimi">
                <img src="görseller/dersAsistanim/10-koyu-tema.webp" alt="DersAsistanım koyu tema">
            </div>

            <p><strong>Gizlilik ve güvenlik:</strong> Çocuk verisi işlendiği için KVKK aydınlatma metni, kayıtta zorunlu onay ve "Hesabımı ve verilerimi sil" akışı var. Kendine zarar verme ifadelerini algılayıp ders önerisini durduran bir güvenlik kuralı ve arka planda inip "Güncelle" denince devreye giren güvenli güncelleme de bulunuyor.</p>

            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>Flutter Dart</li>
                <li>PWA</li>
                <li>Service Worker</li>
                <li>Supabase (PostgreSQL, RLS)</li>
                <li>IndexedDB (Sembast)</li>
                <li>fl_chart</li>
                <li>Vercel</li>
                <li>454 otomatik test</li>
            </ul>
        `
    },
    'CodeLatch': {
        title: 'CodeLatch Güvenlik Tarayıcısı',
        content: `
            <p>
                <strong>CodeLatch</strong>, yapay zekâ desteğiyle (vibe coding) geliştirilen projeleri yayına çıkmadan önce tarayan
                kural tabanlı bir güvenlik kontrol aracıdır. Proje klasörünü seçersiniz; tarama tarayıcınızın içinde yapılır,
                bulunan açıklar puanlanır ve her biri çözümüyle birlikte raporlanır.
            </p>

            <div class="image-row wide">
                <img src="görseller/codeLatch/06-masaustu-ana-sayfa.webp" alt="CodeLatch ana sayfa ve kural paketleri" loading="lazy">
            </div>

            <h3>Problem</h3>
            <p>
                Yapay zekâ araçlarıyla çalışan bir uygulama çıkarmak kolaylaştı, ama güvenlik ayarları çoğu zaman gözden kaçıyor:
                kapalı unutulan veritabanı kuralları, koda gömülü anahtarlar, oturum kontrolü olmayan API uçları. Amacım bu hataları
                yayından önce yakalayan, kodu başka bir yere göndermeyen ve sonucu anlaşılır bir dille anlatan bir araç yapmaktı.
            </p>

            <h3>Ürettiğim Çözüm</h3>
            <ul class="feature-list">
                <li><strong>29 güvenlik kuralı:</strong> Gizli anahtarlar, veritabanı (Supabase RLS, Firebase), oturum ve yetki, yapılandırma ve kod olmak üzere beş grupta. Aynı kod her taramada aynı sonucu verir.</li>
                <li><strong>Tarama tarayıcıda:</strong> Seçilen klasör yalnızca bellekte okunur, sunucuya kaynak kod gönderilmez ve <code>.env</code> dosyaları okunmaz.</li>
                <li><strong>Yapay zekâ maliyeti yok:</strong> Denetimi yapay zekâ servisi değil, TypeScript ile yazılmış kural motoru yapar.</li>
                <li><strong>Koda dokunmaz:</strong> Düzeltmeyi kendisi uygulamaz; adımları, örnek kodu ve yapay zekâ editörüne yapıştırılacak hazır metni verir.</li>
            </ul>

            <h3>Öne Çıkan Özellikler</h3>

            <p><strong>Puanlı rapor:</strong> Proje 100 üzerinden puan ve harf notu alır. Bulgular kritik, yüksek, orta ve düşük olarak ayrılır, kategoriye göre süzülür ve rapor Markdown dosyası olarak indirilir.</p>
            <div class="image-row wide">
                <img src="görseller/codeLatch/07-masaustu-rapor.webp" alt="CodeLatch tarama raporu, güvenlik skoru ve bulgu sayıları" loading="lazy">
            </div>

            <p><strong>Bulgu detayı:</strong> Her bulguda sorunlu satır, saldırganın bununla ne yapabileceği ve adım adım çözüm yer alır. Ekranlardaki tarama, açıkları bilerek bırakılmış örnek bir projeye aittir.</p>
            <div class="image-row wide">
                <img src="görseller/codeLatch/08-masaustu-bulgu.webp" alt="CodeLatch bulgu listesi, saldırı etkisi ve düzeltme adımları" loading="lazy">
            </div>

            <p><strong>Kontrol listesi ve rehber:</strong> Koddan anlaşılamayan adımlar (yedekleme, anahtar yenileme gibi) için yayın öncesi kontrol listesi ve bütün kuralları açıklayan bir rehber var. Arayüz telefonda da kullanılabilir, açık ve koyu teması bulunur.</p>
            <div class="image-row">
                <img src="görseller/codeLatch/04-kontrol-listesi.webp" alt="CodeLatch yayın öncesi kontrol listesi" loading="lazy">
                <img src="görseller/codeLatch/05-rehber.webp" alt="CodeLatch kullanım ve kural rehberi" loading="lazy">
            </div>

            <p><strong>Sunucu sürümü:</strong> GitHub ile giriş yapıp yalnızca sahibi ya da yöneticisi olunan repoları tarama ve yanlış alarm bildirimlerinin yönetim paneline düşmesi sunucu sürümünde çalışır. Yayındaki web sürümü bilgisayardan klasör taraması yapar.</p>

            <h3>Kullanılan Teknolojiler</h3>
            <ul class="tech-list">
                <li>TypeScript</li>
                <li>Next.js</li>
                <li>React</li>
                <li>Tailwind CSS</li>
                <li>PostgreSQL (Drizzle ORM)</li>
                <li>GitHub App</li>
                <li>Firebase Hosting</li>
            </ul>
        `
    }
};

// Proje detaylarının altında gösterilen kaynak kod / canlı site bağlantıları
const projectLinks = {
    'KampusIkizi': { live: 'https://osmnnuri.github.io/kampus-ikizi-web/', liveLabel: 'Uygulamayı aç' },
    'FinansDefteri': { repo: 'https://github.com/osmnnuri/FinansDefteri-Showcase', live: 'https://financeapp-997b3.web.app/?demo=1', liveLabel: 'Canlı demoyu dene' },
    'DersAsistanim': { repo: 'https://github.com/osmnnuri/dersasistanim-showcase', live: 'https://dersasistanim.vercel.app', liveLabel: 'Uygulamayı aç' },
    'DevTrack': { repo: 'https://github.com/osmnnuri/DevTrack-Showcase' },
    'Yasarlar24': { repo: 'https://github.com/osmnnuri/Yasarlar24ManitouKiralama-Showcase', live: 'https://yasarlar24manitoukiralama.com' },
    'MangaApp': { repo: 'https://github.com/osmnnuri/MangaAppCompose-Showcase' },
    'AetherWorld': { repo: 'https://github.com/osmnnuri/SM-CardWars-v2-AetherWorldCardWars-Showcase' },
    'cardwars': { repo: 'https://github.com/osmnnuri/SM-CardWars-Demo---Showcase' },
    'notehub': { repo: 'https://github.com/osmnnuri/NoteHub-Showcase' },
    'BlackJack': { repo: 'https://github.com/osmnnuri/Blackjack-Showcase' },
    'YemekKitabi': { repo: 'https://github.com/osmnnuri/YemekKitabi-Showcase' },
    'CodeLatch': { live: 'https://codelatch-osmnnuri.web.app', liveLabel: 'Uygulamayı aç' }
};

function linkButtons(links) {
    if (!links) return "";
    let html = "";
    if (links.live) html += `<a class="btn primary" href="${links.live}" target="_blank" rel="noopener">${links.liveLabel || "Canlı siteyi aç"} &nearr;</a>`;
    if (links.repo) html += `<a class="btn" href="${links.repo}" target="_blank" rel="noopener">GitHub'da incele</a>`;
    return `<div class="modal-links">${html}</div>`;
}

function openProject(id) {
    const data = projectData[id];

    if (data) {
        showModal(`<h2 id="modal-title">${data.title}</h2>${data.content}${linkButtons(projectLinks[id])}`, window.telefon?.zemin(id));
    }
}

let lastFocused = null;

function showModal(html, color) {
    const modal = document.getElementById("projectModal");
    const body = document.getElementById("modal-body");
    const content = modal.querySelector(".modal-content");
    lastFocused = document.activeElement;
    body.innerHTML = html;
    const title = body.querySelector("h2");
    if (title) {
        title.id = "modal-title";
        modal.setAttribute("aria-labelledby", "modal-title");
    }
    content.scrollTop = 0;
    content.style.cssText = color ? `--mr:${color}` : "";
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    // Modal açıkken arka plan kaymasın; kaydırma çubuğunun yeri boş kalsın ki sayfa oynamasın
    document.body.style.paddingRight = window.innerWidth - document.documentElement.clientWidth + "px";
    document.body.style.overflow = "hidden";
    content.focus({ preventScroll: true });
}

function closeModal() {
    const modal = document.getElementById("projectModal");
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = document.body.style.paddingRight = ""; // Kaydırmayı geri aç
    if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}

document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("projectModal");
    // Önce açık pencere, pencere yoksa telefonda açık olan uygulama kapanır
    if (event.key === "Escape") {
        if (modal.classList.contains("show")) closeModal(); else window.telefon?.kapat();
    }

    // Modal açıkken Tab tuşu pencerenin içinde dolaşsın
    if (event.key !== "Tab" || !modal.classList.contains("show")) return;
    const focusables = [...modal.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal.querySelector(".modal-content"))) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
});

// Detay içindeki <a data-project="..."> bağlantıları ilgili projeyi açar
document.addEventListener("click", (event) => {
    const link = event.target.closest("#modal-body [data-project]");
    if (!link) return;
    event.preventDefault();
    openProject(link.dataset.project);
});

// Kapatma butonu ve dışarı tıklama olayları
const closeBtn = document.querySelector(".close-button");
if (closeBtn) closeBtn.onclick = closeModal;

window.onclick = (event) => {
    const modal = document.getElementById("projectModal");
    if (event.target == modal) closeModal();
};

// --- Bölüm linkleri: adres çubuğuna #bolum eklemeden kaydır ---
document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented) return;
    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (!target) return;
    event.preventDefault();
    if (target.id === "projects") window.telefon?.goster();
    target.scrollIntoView(); // scroll-behavior ve scroll-padding-top CSS'ten gelir
});

// Sayfa #bolum ile açıldıysa adresi temizle ve o bölüme in (görseller yüklenince bir kez daha)
if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    history.replaceState(null, "", window.location.pathname + window.location.search);
    const jump = () => target?.scrollIntoView({ behavior: "instant" });
    jump();
    window.addEventListener("load", jump, { once: true });
}

// --- Etkileşimli terminal ---
const termOutputs = {
    hakkimda: `<p><b>Osman Nuri Yaşar</b></p>
        <p>İnönü Üniversitesi Bilgisayar Mühendisliği öğrencisi.</p>
        <p><span class="key">uzmanlık</span> Mobil uygulama geliştirme</p>
        <p><span class="key">alanlar</span> Web · Siber güvenlik</p>
        <p><span class="key">hedef</span> Çok yönlü bir geliştirici olmak</p>`,
    yetenekler: `<p><span class="key">diller</span> Kotlin, Java, Dart, Python, C, JavaScript</p>
        <p><span class="key">mobil</span> Jetpack Compose, Flutter, React Native, Room</p>
        <p><span class="key">web</span> HTML &amp; CSS, Responsive Tasarım, SEO</p>
        <p><span class="key">servis</span> Firebase, Firestore, REST API</p>
        <p><span class="key">araçlar</span> Android Studio, VS Code, IntelliJ IDEA</p>`,
    projeler: `<p>Öne çıkan projeler (açmak için tıklayın):</p>
        <p><button type="button" onclick="openProject('KampusIkizi')">→ Kampüs İkizi</button> <span class="dim">Flutter · Dart</span></p>
        <p><button type="button" onclick="openProject('FinansDefteri')">→ Finans Defteri</button> <span class="dim">Flutter</span></p>
        <p><button type="button" onclick="openProject('DersAsistanim')">→ DersAsistanım</button> <span class="dim">Flutter · PWA</span></p>
        <p><button type="button" onclick="openProject('AetherWorld')">→ Aether World</button> <span class="dim">Flutter · Oyun</span></p>
        <p><button type="button" onclick="openProject('DevTrack')">→ DevTrack</button> <span class="dim">Kotlin · Compose</span></p>
        <p><button type="button" onclick="openProject('Yasarlar24')">→ Yaşarlar 24</button> <span class="dim">Web</span></p>
        <p><a href="#projects">15 projenin tümü telefonda ↑</a></p>`,
    guvenlik: `<p><span class="key">çalışma</span> Uygulama güvenliği</p>
        <p><span class="key">çalışma</span> Bilgisayar ağları / iletişimi</p>
        <p><span class="key">görev</span> Siber Güvenlik Topluluğu Ar-Ge Başkanı</p>
        <p><span class="key">proje</span> Siber Sözlük (INUFEST 2026)</p>
        <p class="dim">Bu alanda çalışmalarıma yeni başladım.</p>`,
    iletisim: `<p><span class="key">e-posta</span> <a href="mailto:osmannuriyasar57@gmail.com">osmannuriyasar57@gmail.com</a></p>
        <p><span class="key">github</span> <a href="https://github.com/osmnnuri" target="_blank" rel="noopener">github.com/osmnnuri</a></p>
        <p><span class="key">linkedin</span> <a href="https://www.linkedin.com/in/osman-nuri-yaşar-59901a324/" target="_blank" rel="noopener">Osman Nuri Yaşar</a></p>`
};

const termScreen = document.getElementById("termScreen");
const termButtons = document.querySelectorAll(".term-cmds button");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let termRun = 0;

function runCommand(cmd) {
    const run = ++termRun; // Yeni komut, süren yazma animasyonunu iptal eder
    termButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cmd === cmd)));
    termScreen.innerHTML = `<p class="term-line"><span class="prompt">$</span> <span class="typed"></span><span class="caret"></span></p>`;
    const typed = termScreen.querySelector(".typed");

    const showOutput = () => {
        termScreen.querySelector(".caret").remove();
        termScreen.insertAdjacentHTML("beforeend", `<div class="term-out">${termOutputs[cmd]}</div>`);
    };

    if (reduceMotion) {
        typed.textContent = cmd;
        showOutput();
        return;
    }

    let index = 0;
    const typeNext = () => {
        if (run !== termRun) return;
        typed.textContent = cmd.slice(0, ++index);
        if (index < cmd.length) setTimeout(typeNext, 45);
        else setTimeout(() => { if (run === termRun) showOutput(); }, 180);
    };
    typeNext();
}

termButtons.forEach(button => button.addEventListener("click", () => runCommand(button.dataset.cmd)));
if ("IntersectionObserver" in window) {
    const terminalObserver = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        if (!termRun) runCommand("hakkimda");
        terminalObserver.disconnect();
    });
    terminalObserver.observe(document.getElementById("terminal"));
} else runCommand("hakkimda");

// --- Proje türü filtresi ---
const filterButtons = document.querySelectorAll(".filters button");
function applyFilter() {
    const type = document.querySelector('.filters [aria-pressed="true"]').dataset.filter;
    document.querySelectorAll("#projectGrid [data-type]").forEach(row => { row.hidden = type !== "all" && row.dataset.type !== type; });
}
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
        applyFilter();
    });
});

if ("IntersectionObserver" in window) {
    // --- Menüde bulunulan bölümü vurgula ---
    const navAnchors = document.querySelectorAll(".nav-links a");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navAnchors.forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + entry.target.id));
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
    window.sectionObserver = sectionObserver;
}

// --- Projeler ve blog: admin panelinden yönetilen içerik (Supabase) ---
// Veritabanına ulaşılamazsa telefon.js içindeki YEDEK ve yukarıdaki projectData kullanılmaya devam eder.
const esc = window.escapeHtml;

async function loadProjects() {
    let rows;
    try {
        rows = await window.sbGet("projects?select=*&published=eq.true&order=sort_order.asc,created_at.asc");
    } catch {
        return; // statik içerik kalır
    }
    if (!Array.isArray(rows) || !rows.length) return;

    Object.keys(projectData).forEach(k => delete projectData[k]);
    Object.keys(projectLinks).forEach(k => delete projectLinks[k]);
    rows.forEach(p => {
        projectData[p.id] = { title: esc(p.modal_title || p.title), content: p.content_html };
        if (p.repo_url || p.live_url) projectLinks[p.id] = { repo: p.repo_url, live: p.live_url, liveLabel: p.live_label };
    });

    window.telefon?.kur(rows);
    applyFilter(); // Seçili filtreyi koru

    const count = document.getElementById("projectCount");
    if (count) count.textContent = rows.length;

    termOutputs.projeler = `<p>Öne çıkan projeler (açmak için tıklayın):</p>
        ${rows.filter(p => p.featured).map(p => `<p><button type="button" onclick="openProject('${p.id}')">→ ${esc(p.title)}</button> <span class="dim">${esc((p.tags || []).slice(0, 2).join(" · "))}</span></p>`).join("")}
        <p><a href="#projects">${rows.length} projenin tümü telefonda ↑</a></p>`;
}

const POST_KINDS = { yazi: "Yazı", rapor: "Rapor", not: "Not" };

async function loadBlogPreview() {
    const section = document.getElementById("blog");
    const list = document.getElementById("blogPreview");
    if (!section || !list) return;
    let posts;
    try {
        posts = await window.sbGet("posts?select=slug,title,excerpt,kind,cover_url,published_at,reading_minutes,file_name&status=eq.published&order=published_at.desc&limit=3");
    } catch {
        return; // sayfadaki açıklama kalır
    }
    if (!posts.length) return;
    list.innerHTML = posts.map(post => `
        <a class="post-card" href="blog/yazi.html?s=${encodeURIComponent(post.slug)}">
            ${post.cover_url ? `<img src="${esc(post.cover_url)}" alt="" loading="lazy">` : ""}
            <div class="post-card-body">
                <div class="meta"><span class="year">${POST_KINDS[post.kind] || "Yazı"}</span><span>${window.formatDateTr(post.published_at)}</span>${post.reading_minutes ? `<span>${post.reading_minutes} dk okuma</span>` : ""}</div>
                <h3>${esc(post.title)}</h3>
                ${post.excerpt ? `<p>${esc(post.excerpt)}</p>` : ""}
                ${post.file_name ? `<span class="post-file">Ek: ${esc(post.file_name)}</span>` : ""}
            </div>
        </a>`).join("");

}

loadProjects();
loadBlogPreview();

// --- Güncel sürüm kontrolü: eski önbelleği yok sayan service worker ---
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {});
}
