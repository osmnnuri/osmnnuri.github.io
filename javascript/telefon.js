/* Ana sayfadaki telefon: arka yüzündeki logoyla açılır, döner; öne çıkan projeler ana ekranında birer uygulamadır.
   Projeler yönetim panelinden gelir (index.js -> telefon.kur). Veritabanına ulaşılamazsa aşağıdaki YEDEK kullanılır. */
(() => {
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const sahne = $('.sahne');
if (!sahne) return;
const esc = window.escapeHtml, sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cek = (dizi, f) => dizi.map(f).join('');

const YEDEK = [
    {"id": "KampusIkizi", "title": "Kampüs İkizi", "year": "2026", "type_label": "Mobil Uygulama · Web", "category": "app", "featured": true, "summary": "İnönü Üniversitesi kampüsünü üç boyutlu gezdiren, bütçe kararlarının karbon ve gider etkisini gösteren dijital ikiz.", "highlights": ["43 bina, yollar ve arazi: OpenStreetMap verisinden üretilen 3B kampüs", "5 yıllık bütçe, bakım ve karbon simülasyonu", "Gerçek güneş konumu, hava durumu ve gece modu", "COP31 için ekip projesi; proje yöneticisi ve geliştiriciyim"], "tags": ["Flutter", "Dart", "MapLibre GL", "WebGL", "Python", "Blender"], "cover_kind": "phone", "cover_images": [{"alt": "Kampüs İkizi, Mühendislik Fakültesi ve Pembe Yol çevresi", "src": "görseller/kampusIkizi/01-kampus.webp", "width": 1080, "height": 2400}, {"alt": "Kampüs İkizi, gece modu", "src": "görseller/kampusIkizi/02-gece.webp", "width": 1080, "height": 2400}, {"alt": "Kampüs İkizi, sürdürülebilirlik ekranı", "src": "görseller/kampusIkizi/03-surdurulebilirlik.webp", "width": 1080, "height": 2400}], "live_url": "https://osmnnuri.github.io/kampus-ikizi-web/"},
    {"id": "FinansDefteri", "title": "Finans Defteri", "year": "2026", "type_label": "Mobil Uygulama", "category": "app", "featured": true, "summary": "Kayıt tutmayı zahmetsiz hale getiren kişisel finans uygulaması.", "highlights": ["Sesle, ekran görüntüsüyle veya elle işlem ekleme", "Aylık rapor, PDF çıktısı, bütçe ve hatırlatıcılar", "Çevrimdışı çalışma ve PIN kilidi"], "tags": ["Flutter", "Dart", "Firebase", "Firestore", "PWA"], "cover_kind": "phone", "cover_images": [{"alt": "Finans Defteri ana ekran", "src": "görseller/finansDefteri/04-ana-ekran.webp", "width": 1080, "height": 2400}, {"alt": "Finans Defteri koyu tema", "src": "görseller/finansDefteri/13-koyu-ana-ekran.webp", "width": 1080, "height": 2400}], "live_url": "https://financeapp-997b3.web.app/?demo=1"},
    {"id": "DersAsistanim", "title": "DersAsistanım", "year": "2026", "type_label": "Mobil Uygulama · PWA", "category": "app", "featured": true, "summary": "İlkokul, ortaokul (LGS) ve lise (YKS) öğrencileri için maskotlu ders çalışma asistanı; öğretmeni ve veliyi aynı uygulamada buluşturur.", "highlights": ["Okul ve koçluk programına göre akıllı haftalık plan", "Lisede YKS sayacı, puan hesaplayıcı, deneme ve konu takibi", "Öğretmen ve veli hesapları, bulut eşitleme, KVKK uyumu"], "tags": ["Flutter", "Dart", "PWA", "Supabase", "PostgreSQL"], "cover_kind": "phone", "cover_images": [{"alt": "DersAsistanım ana sayfa ve maskot asistan", "src": "görseller/dersAsistanim/01-ana-sayfa.webp", "width": 1080, "height": 2400}, {"alt": "DersAsistanım YKS puan hesaplayıcı", "src": "görseller/dersAsistanim/12-yks-puan.webp", "width": 1080, "height": 2400}, {"alt": "DersAsistanım öğretmen paneli", "src": "görseller/dersAsistanim/15-ogretmen-paneli.webp", "width": 1080, "height": 2400}], "live_url": "https://dersasistanim.vercel.app"},
    {"id": "AetherWorld", "title": "Aether World Card Wars", "year": "2026", "type_label": "Mobil Oyun", "category": "game", "featured": true, "summary": "Desteni kurup ekipmanını kuşandığın, yapay zekâya ya da arkadaşına karşı oynanan, Türkçe, İngilizce ve Çince strateji kart oyunu.", "highlights": ["100 bölümlük hikâye modu, dallanan yan hikâyeler ve hamleleri puanlayan yapay zekâ rakip", "Ekipman, efsun, rütbeye göre kart tasarımları ve 3D sandıklar", "Günlük giriş, şans çarkı, antrenman mini oyunları ve arkadaş sistemi", "Oda koduyla çevrimiçi maç ve ayrı yönetim paneli"], "tags": ["Flutter", "Dart", "Node.js", "Firebase", "Vercel", "Netlify"], "cover_kind": "phone", "cover_images": [{"alt": "Aether World ana menü", "src": "görseller/aetherWorld/02-ana-menu.webp", "width": 540, "height": 1199}, {"alt": "Aether World savaş ekranı", "src": "görseller/aetherWorld/04-savas.webp", "width": 540, "height": 1199}, {"alt": "Aether World deste ve envanter", "src": "görseller/aetherWorld/07-deste.webp", "width": 540, "height": 1199}]},
    {"id": "DevTrack", "title": "DevTrack", "year": "2026", "type_label": "Mobil Uygulama", "category": "app", "featured": true, "summary": "Çalışmaları düzenli ve sistematik ilerletmek için tasarlanmış planlayıcı uygulaması.", "highlights": ["Projeleri görevlere bölme ve ilerleme takibi", "Tamamlanan projeleri arşivleme ve yeniden geliştirme"], "tags": ["Kotlin", "Compose", "Room", "Firebase"], "cover_kind": "phone", "cover_images": [{"alt": "DevTrack ana ekran", "src": "görseller/devTrack/devTrack_mainScreen.webp", "width": 361, "height": 757}, {"alt": "DevTrack proje detayı", "src": "görseller/devTrack/devTrack_projectdetail.webp", "width": 365, "height": 763}, {"alt": "DevTrack arşiv", "src": "görseller/devTrack/devTrack_archive.webp", "width": 362, "height": 761}]},
    {"id": "Yasarlar24", "title": "Yaşarlar 24 Manitou Kiralama", "year": "2026", "type_label": "Web", "category": "web", "featured": true, "summary": "Gerçek bir işletme için geliştirilen, mobil uyumlu kurumsal web sitesi.", "highlights": ["Hizmet tanıtımı, bölge bazlı fiyatlar, galeri ve yorumlar", "SEO, Search Console ve domain yönetimi"], "tags": ["HTML", "CSS", "JavaScript", "Firebase Hosting", "SEO"], "cover_kind": "phone", "cover_images": [{"alt": "Yaşarlar 24 ana sayfa, telefon", "src": "görseller/yasarlar24/01-mobil-ana-sayfa.webp", "width": 1080, "height": 2400}, {"alt": "Yaşarlar 24 hizmetler, telefon", "src": "görseller/yasarlar24/02-mobil-hizmetler.webp", "width": 1080, "height": 2400}, {"alt": "Yaşarlar 24 iletişim, telefon", "src": "görseller/yasarlar24/03-mobil-iletisim.webp", "width": 1080, "height": 2400}], "live_url": "https://yasarlar24manitoukiralama.com"},
    {"id": "MangaApp", "title": "TrendManga", "year": "2026", "type_label": "Mobil Uygulama", "category": "app", "summary": "Mangaları isim ve puanlarıyla listeleyen, API destekli Compose uygulaması.", "tags": ["Kotlin", "Compose", "API"], "cover_kind": "phone", "cover_images": [{"alt": "", "src": "görseller/mangaApp/mangaapp1.webp", "width": 357, "height": 753}]},
    {"id": "cardwars", "title": "Kart Savaşları (v1.0)", "year": "2026", "type_label": "Mobil Oyun", "category": "game", "summary": "Aether World'ün ilk hâli: üç kartla yapay zekâya karşı oynanan sıra tabanlı demo.", "tags": ["Kotlin", "ViewBinding", "Navigation"], "cover_kind": "phone", "cover_images": [{"alt": "", "src": "görseller/cardwars/cardwars_menu.webp", "width": 358, "height": 760}]},
    {"id": "notehub", "title": "NoteHub", "year": "2025", "type_label": "Mobil Uygulama", "category": "app", "summary": "Plan ve görevleri kaydeden, kaydırarak silme destekli not uygulaması.", "tags": ["Kotlin", "Room", "RecyclerView"], "cover_kind": "phone", "cover_images": [{"alt": "", "src": "görseller/noteHub/notehubmain.webp", "width": 377, "height": 792}]},
    {"id": "BlackJack", "title": "BlackJack", "year": "2025", "type_label": "Mobil Oyun", "category": "game", "summary": "Klasik blackjack mantığını mobil cihaza taşıyan kart oyunu.", "tags": ["Kotlin", "XML"], "cover_kind": "phone", "cover_images": [{"alt": "", "src": "görseller/blackjack/blackjackmain.webp", "width": 376, "height": 822}]},
    {"id": "wordgame", "title": "Kelime Oyunu", "year": "2025", "type_label": "Mobil Oyun", "category": "game", "summary": "Farklı kategorilerdeki kelimeleri tahmin etmeye dayalı kelime oyunu.", "tags": ["Kotlin", "Room"], "cover_kind": "phone", "cover_images": [{"alt": "", "src": "görseller/kelimeoyunu/kelimeoyunu.webp", "width": 391, "height": 813}]},
    {"id": "YemekKitabi", "title": "Yemek Kitabı", "year": "2025", "type_label": "Mobil Uygulama", "category": "app", "summary": "Yemekleri tarif ve görselleriyle cihaza kaydeden tarif defteri.", "tags": ["Kotlin", "Room"], "cover_kind": "phone", "cover_images": [{"alt": "", "src": "görseller/yemekkitabi/yemekkitabi.webp", "width": 395, "height": 836}]},
    {"id": "izeka", "title": "IZeka", "year": "2024", "type_label": "Mobil Uygulama", "category": "app", "summary": "INUFEST'te sunulan, ekipçe geliştirilen oyunlaştırılmış eğitim platformu.", "tags": ["Kotlin", "XML", "Local DB"], "cover_kind": "square", "cover_images": [{"alt": "", "src": "görseller/IZeka/proje_kapak.webp", "width": 499, "height": 499}]},
    {"id": "cafe", "title": "Kafe Garson-Müşteri Arayüzü", "year": "2024", "type_label": "Web", "category": "web", "summary": "Garson paneli ve müşteri sipariş menüsünden oluşan web arayüzü.", "tags": ["HTML", "CSS"], "cover_kind": "phone", "cover_images": [{"alt": "Garson paneli, masalar ve siparişler", "src": "görseller/Kafe/garson_paneli_dikey.webp", "width": 372, "height": 827}, {"alt": "Müşteri paneli, ürünün malzemelerini düzenleme", "src": "görseller/Kafe/musteri_paneli_dikey.webp", "width": 363, "height": 807}]},
    {"id": "CodeLatch", "title": "CodeLatch", "year": "2026", "type_label": "Web", "category": "web", "summary": "Yapay zekâ ile (vibe coding) geliştirilen projeleri bilgisayarınızda tarayan, güvenlik açıklarını puanlayıp çözümüyle birlikte raporlayan web uygulaması.", "highlights": ["29 kural: sızan anahtarlar, açık veritabanı kuralları, korumasız API uçları", "Tarama tarayıcıda yapılır, kodunuz sunucuya gönderilmez", "Tamamen maliyetsiz: denetimi yapay zekâ servisi değil, kural motoru yapar"], "tags": ["TypeScript", "Next.js", "React", "Tailwind CSS", "Siber Güvenlik", "Blue Team"], "cover_kind": "phone", "cover_images": [{"alt": "CodeLatch ana sayfa", "src": "görseller/codeLatch/01-ana-sayfa.webp", "width": 1080, "height": 2400}, {"alt": "CodeLatch tarama raporu ve güvenlik skoru", "src": "görseller/codeLatch/02-tarama-raporu.webp", "width": 1080, "height": 2400}, {"alt": "CodeLatch bulgu detayı ve düzeltme rehberi", "src": "görseller/codeLatch/03-bulgu-detayi.webp", "width": 1080, "height": 2400}], "live_url": "https://codelatch-osmnnuri.web.app"},
];

/* ---- Projelerin telefondaki görünümü: renk, simge, kısa ad. Listede olmayan yeni proje türünün çizimiyle gelir,
        rengi ilk ekran görüntüsünden bulunur ---- */
const BILINEN = {
    KampusIkizi: { r: '#4a6b34', cizim: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', zemin: ['#e3ebdb', '#1e2a19'] },
    FinansDefteri: { r: '#1450ad', resim: 'finans-defteri', zemin: ['#dfe9f7', '#152338'] },
    DersAsistanim: { r: '#d3f3ec', resim: 'dersasistanim', zemin: ['#d9ece8', '#11302d'] },
    AetherWorld: { r: '#2b1a4a', resim: 'aether-world', zemin: ['#e6dff3', '#251a3a'], kisa: 'Aether World' },
    DevTrack: { r: '#8b45e8', cizim: 'M4 7l2 2 3-3M12 8h8M4 16l2 2 3-3M12 17h8', zemin: ['#e3e2ee', '#22202f'] },
    Yasarlar24: { r: '#c4161c', yazi: '24', zemin: ['#f5e1df', '#371a1b'], kisa: 'Yaşarlar 24' },
    MangaApp: { r: '#c2410c', cizim: 'M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14' },
    cardwars: { r: '#1f6f8b', cizim: 'M9 4h10v13H9zM6 7l-2 .6L7.2 20l8-2' },
    notehub: { r: '#b7791f', cizim: 'M6 4h12v16H6zM9 9h6M9 13h6M9 17h3' },
    BlackJack: { r: '#166534', cizim: 'M12 4c3 4 7 6 7 10a3.5 3.5 0 0 1-6 2.500l1 3.500h-4l1-3.500a3.5 3.5 0 0 1-6-2.500c0-4 4-6 7-10z' },
    wordgame: { r: '#4756b8', cizim: 'M4 4h16v16H4zM9 16l3-8 3 8M10 13.500h4' },
    YemekKitabi: { r: '#b4432f', cizim: 'M8 4v5a2 2 0 0 1-4 0V4M6 11v9M17 20V4c-2.5 1-3.5 4-3.5 8H17' },
    izeka: { r: '#0e7490', cizim: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.900V15h7v-1.100A6 6 0 0 0 12 3z', ekran: 'görseller/IZeka/izeka-ekran.webp' },
    cafe: { r: '#7a4b2a', cizim: 'M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 9h2a2.5 2.5 0 0 1 0 5h-2', kisa: 'Kafe Arayüzü' },
    CodeLatch: { r: '#1e3a8a', cizim: 'M12 3c2 1.600 4.500 2.500 7 2.500V12c0 4.500-2.800 7.500-7 9-4.200-1.500-7-4.500-7-9V5.500C7.500 5.500 10 4.600 12 3z', zemin: ['#e1e8f5', '#141c2e'] },
};
const TUR = {
    app: 'M7 3h10v18H7zM11 18h2',
    game: 'M7 8h10a4 4 0 0 1 4 4v2a3 3 0 0 1-5.500 1.500h-7A3 3 0 0 1 3 14v-2a4 4 0 0 1 4-4zM8 10.500v3M6.500 12h3M16 12h.01',
    web: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18z',
};
const bulunan = {}; // görselden bulunan renkler

const uygulama = p => {
    const b = BILINEN[p.id] || {};
    return {
        ...b, id: p.id, ad: p.title, kisa: b.kisa || p.title.replace(/\s*\(.*\)$/, ''), r: b.r || bulunan[p.id] || '#2f3a40',
        cizim: b.cizim || TUR[p.category] || TUR.app, tur: String(p.type_label || '').replaceAll(' · ', ', '), cins: p.category, yil: p.year, ozet: p.summary,
        li: p.highlights || [], araclar: (p.tags || []).join(', '), one: p.featured, bicim: p.cover_kind, kapak: p.cover_images || [], adres: p.live_url,
    };
};
const zemin = p => p?.zemin ? `light-dark(${p.zemin[0]},${p.zemin[1]})` : 'var(--s)';
const ikon = p => `<span class="ik" style="--r:${p.r}">${p.resim ? `<img src="görseller/simge/${p.resim}.webp" alt="" width="96" height="96">` : p.yazi ? `<b>${p.yazi}</b>` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p.cizim}"/></svg>`}</span>`;

// Projenin ekranları: önce kapak görselleri, sonra detay yazısındakiler
const belge = p => new DOMParser().parseFromString(projectData[p.id]?.content || '', 'text/html');
const gorseller = p => {
    if (p.ekran) return [{ src: p.ekran }];
    const hepsi = [...p.kapak, ...$$(p.bicim === 'phone' ? 'img:not(.wide img)' : 'img', belge(p)).map(i => ({ src: i.getAttribute('src'), alt: i.alt }))];
    return hepsi.filter((g, i) => g.src && hepsi.findIndex(x => x.src === g.src) === i).slice(0, p.bicim === 'square' ? 1 : 3);
};
const ekranlar = p => {
    const img = gorseller(p).map((x, i) => `<img src="${esc(x.src)}" alt="${esc(x.alt || `${p.ad}, ekran ${i + 1}`)}">`);
    if (!img.length) return [`<div class="tek" style="--r:${p.r}">${ikon({ ...p, r: '#ffffff1f' })}${esc(p.ad)}</div>`];
    if (p.bicim === 'square' && !p.ekran) return [`<div class="tek" style="--r:${p.r}">${img[0]}</div>`];
    if (p.bicim === 'landscape') return [`<div class="web"><div class="adres"><span>${esc(p.adres ? p.adres.replace(/^https?:\/\//, '').split('/')[0] : p.kisa)}</span></div>${img.join('')}</div>`];
    return img;
};
const onyukle = (p, n) => gorseller(p).slice(0, n).forEach(g => { new Image().src = g.src; });

/* ---- Telefonun parçaları ---- */
const taraf = $('.taraf'), yer = $('.yer'), don = $('.don'), arka = $('.don .arka'), golge = $('.golge'), ek = $('.ekran'), uyg = $('.uyg'), ana = $('#ana'), det = $('#det');
const cubuk = $('.navbar'), izgara = $('#uygulamalar'), liste = $('#featuredList'), alt = $('#projectGrid');
const dar = () => innerWidth <= 820;
don.insertAdjacentHTML('afterbegin', cek([...Array(15).keys()], i => cek(['', ' a'], a => `<i class="kat${a}" style="--z:${(i / 14 - .5).toFixed(3)}"></i>`)));
const saatYaz = () => {
    const s = new Date(), hm = s.toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' });
    $$('[data-saat]').forEach(e => { e.textContent = hm; });
    $('[data-gun]').textContent = s.toLocaleDateString('tr', { day: 'numeric', month: 'long', weekday: 'long' });
};
saatYaz(); setInterval(saatYaz, 10000);

/* ---- Dönüş: her neden (açılış, sürükleme, kaydırma, sıradaki proje) tek bir hedef açıya yazar, yay oraya götürür ---- */
const YAY = 6.4;
let H = [], aci = sakin ? 0 : 180, hiz = 0, taban = aci, kay = 0, kilit = false, acik = null, tutuyor = null, bekleyen = null, kare = 0, onceki = 0, giris = 0;
const hedef = () => taban + (kay && !kilit && !acik && taban % 360 === 0 ? 180 : 0);
const degistir = () => { bekleyen?.(); bekleyen = null; };
const cizdir = () => {
    const r = aci * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    don.style.transform = `translateZ(calc(var(--k)/-2)) rotateX(${(Math.abs(s) * 2.5).toFixed(2)}deg) rotateY(${(aci % 360).toFixed(2)}deg)`;
    golge.style.transform = `scaleX(${Math.max(.2, Math.abs(c)).toFixed(3)})`;
    arka.style.setProperty('--p', s.toFixed(3));
    if (bekleyen && c < -.1) degistir();
    if (c > .5) ek.classList.remove('uyku');
    if (ek.inert !== c < 0) ek.inert = c < 0;
};
const adim = t => {
    let kalan = Math.min(.25, Math.max(.004, (t - onceki) / 1000)); onceki = t;
    if (!tutuyor) {
        // Kare hızı düşse de dönüş aynı sürede biter; ekran, arka yüz görünürken değişir
        for (; kalan > 0; kalan -= .012) {
            const dt = Math.min(.012, kalan);
            hiz += (YAY * YAY * (hedef() - aci) - 2 * YAY * hiz) * dt; aci += hiz * dt;
            if (bekleyen && Math.cos(aci * Math.PI / 180) < -.1) degistir();
        }
        if (Math.abs(hedef() - aci) < .06 && Math.abs(hiz) < .6) { aci = hedef(); hiz = 0; degistir(); cizdir(); don.classList.remove('hareket'); kare = 0; return; }
    }
    cizdir(); kare = requestAnimationFrame(adim);
};
const dondur = () => {
    if (sakin) { aci = taban; degistir(); cizdir(); return; }
    if (!kare) { don.classList.add('hareket'); onceki = performance.now(); kare = requestAnimationFrame(adim); }
};
const yonel = t => { clearTimeout(giris); taban = t; kilit = kay > 0; dondur(); };
const one = () => yonel(Math.ceil((aci - 1) / 360) * 360);
const cevir = () => yonel(Math.round(hedef() / 180) * 180 + 180);

// Sayfa aşağı inerken telefon arka yüzüne döner, geri gelince ön yüzüne
const kaydir = () => {
    const d = (cubuk.offsetHeight - yer.getBoundingClientRect().top) / don.offsetHeight, k = +(d > (kay ? .1 : .2));
    if (k === kay) return;
    kay = k; if (!k) kilit = false; dondur();
};

// Sürükleyerek çevirme; açık uygulamanın içi kendi ekranlarını kaydırmaya ayrılır
let basilan = null, suruklendi = false;
taraf.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.uyg,.cevir')) return; tutuyor = null; suruklendi = false; basilan = e.clientX; });
taraf.addEventListener('pointermove', e => {
    if (basilan === null) return;
    if (!tutuyor) {
        if (Math.abs(e.clientX - basilan) < 8) return;
        clearTimeout(giris); tutuyor = { x: e.clientX, aci, t: e.timeStamp }; suruklendi = true; hiz = 0; taraf.setPointerCapture(e.pointerId); taraf.classList.add('tut'); dondur();
    }
    const yeni = tutuyor.aci + (e.clientX - tutuyor.x) * .5, dt = Math.max(1, e.timeStamp - tutuyor.t) / 1000;
    hiz = hiz * .6 + (yeni - aci) / dt * .4; aci = yeni; tutuyor.t = e.timeStamp;
    if (sakin) cizdir();
});
const birak = e => {
    basilan = null;
    if (!tutuyor) return;
    if (e.timeStamp - tutuyor.t > 90) hiz = 0;
    hiz = Math.max(-900, Math.min(900, hiz)); tutuyor = null; taraf.classList.remove('tut'); yonel(Math.round((aci + hiz * .2) / 180) * 180);
};
['pointerup', 'pointercancel'].forEach(t => taraf.addEventListener(t, birak));
taraf.addEventListener('dragstart', e => e.preventDefault());
taraf.addEventListener('click', e => { if (suruklendi) { suruklendi = false; e.stopPropagation(); e.preventDefault(); } }, true);
$('.cevir').onclick = arka.onclick = cevir;

/* ---- Ryu: dokununca eğilip kalkar ve sıradaki ipucunu söyler ---- */
const SOZ = ['Bir uygulamaya dokun, açayım.', 'Sürükle, telefon dönsün.', 'Zarfa dokun, Osman’a yaz.'];
const ryu = $('.rihtim .ryu'), soz = $('.soz');
let sozNo = 0, sozSure = 0;
const sus = () => { clearTimeout(sozSure); soz.classList.add('yok'); };
const soyle = n => {
    soz.textContent = SOZ[sozNo = n % SOZ.length]; soz.classList.remove('yok');
    ryu.classList.remove('hop'); ryu.offsetWidth; ryu.classList.add('hop');
    clearTimeout(sozSure); sozSure = setTimeout(sus, 6000);
};
ryu.onclick = () => soyle(sozNo + 1);

/* ---- Uygulamalar ---- */
let gelen = null, vitrin = [];
// Öne çıkandan öne çıkana, alttaki listeden açılandan yine o listedekine geçilir
const sonrakisi = p => { const g = H.filter(x => vitrin.includes(x) === vitrin.includes(p)); return g[(g.indexOf(p) + 1) % g.length]; };
// Detay yazısı boş bırakılmış projede "Detayları gör" gösterilmez
const detayVar = p => { const b = belge(p).body; $$('h2,h3,h4', b).forEach(h => h.remove()); return !!(b.textContent.trim() || $('img', b) || projectLinks[p.id]); };
const doldur = p => {
    const e = ekranlar(p), son = sonrakisi(p), n = e.length;
    uyg.innerHTML = `<div class="say" tabindex="0" role="group" aria-label="${esc(p.ad)} ekranları">${cek(e, x => `<div>${x}</div>`)}</div><button type="button" class="ev" aria-label="Ana ekrana dön"></button>`;
    det.innerHTML = `<div class="gecis"><button type="button" class="geri">← Ana ekran</button><button type="button" class="sonraki">Sonraki: ${esc(son.kisa)} →</button></div>
<div class="ic"><p class="tur">${esc([p.tur, p.yil].filter(Boolean).join(', '))}</p><h2 tabindex="-1">${esc(p.ad)}</h2><p>${esc(p.ozet)}</p>${p.li.length ? `<ul class="ozl">${cek(p.li, l => `<li>${esc(l)}</li>`)}</ul>` : ''}${p.araclar ? `<p class="araclar">${esc(p.araclar)}</p>` : ''}
<div class="hero-actions">${detayVar(p) ? '<button type="button" class="btn primary detay">Detayları gör</button>' : ''}${n > 1 ? `<div class="gez"><button type="button" aria-label="Önceki ekran">‹</button><span>1 / ${n}</span><button type="button" aria-label="Sonraki ekran">›</button></div>` : ''}</div></div>`;
    const say = $('.say', uyg), [once, sonra] = $$('.gez button', det);
    if (once) {
        const git = y => say.scrollBy({ left: y * say.clientWidth, behavior: sakin ? 'auto' : 'smooth' });
        const yaz = () => { const i = Math.round(say.scrollLeft / say.clientWidth); $('.gez span', det).textContent = `${i + 1} / ${n}`; once.disabled = !i; sonra.disabled = i === n - 1; };
        once.onclick = () => git(-1); sonra.onclick = () => git(1); say.onscroll = yaz; yaz();
    }
    $('.ev', uyg).onclick = $('.geri', det).onclick = kapat;
    $('.sonraki', det).onclick = () => sonraki(sonrakisi(acik));
    if ($('.detay', det)) $('.detay', det).onclick = () => openProject(p.id);
    taraf.style.setProperty('--t', zemin(p));
    onyukle(son, 3);
};
// Sıradaki proje: telefon bir tur döner
const sonraki = p => {
    acik = p; det.classList.add('gec');
    bekleyen = () => { doldur(p); det.offsetWidth; det.classList.remove('gec'); $('#duyuru').textContent = p.ad + ' açık'; $('.sonraki', det).focus({ preventScroll: true }); };
    yonel(Math.ceil((aci + 200) / 360) * 360);
    if (dar()) scrollTo({ top: 0 });
};
const ac = (id, dugme) => {
    const p = H.find(x => x.id === id), s = $(`.sim[data-k="${CSS.escape(id)}"] .ik`, izgara);
    if (!p) return;
    const onde = Math.cos(aci * Math.PI / 180) > .98 && !ek.classList.contains('uyku');
    gelen = dugme; acik = p; bekleyen = null; sus();
    // Ön yüz görünüyorsa uygulama simgesinden büyür; arka yüz görünüyorsa telefon, uygulama açık olarak döner
    uyg.classList.toggle('hemen', !onde);
    // Telefonda simgesi olmayan proje ortadan büyür
    ['--x', '--yy'].forEach(k => uyg.style.removeProperty(k));
    if (onde && s) {
        const b = s.getBoundingClientRect(), e = ek.getBoundingClientRect();
        uyg.style.setProperty('--x', (b.left + b.width / 2 - e.left) / e.width * 100 + '%'); uyg.style.setProperty('--yy', (b.top + b.height / 2 - e.top) / e.height * 100 + '%'); uyg.offsetWidth;
    }
    doldur(p); det.classList.remove('gec');
    ek.classList.add('acikken'); sahne.classList.add('acik'); ana.inert = true; det.inert = false;
    if (dar() || sahne.getBoundingClientRect().top < -40) scrollTo({ top: 0, behavior: dar() || sakin ? 'instant' : 'smooth' });
    one();
    $('h2', det).focus({ preventScroll: true });
};
const kapat = () => {
    if (!acik) return;
    acik = bekleyen = null; uyg.classList.remove('hemen'); ek.classList.remove('acikken'); sahne.classList.remove('acik'); det.classList.remove('gec'); ana.inert = false; det.inert = true; taraf.style.removeProperty('--t');
    if (dar()) scrollTo({ top: scrollY + taraf.getBoundingClientRect().top - cubuk.offsetHeight, behavior: 'instant' });
    kilit = kay > 0;
    if (Math.cos(aci * Math.PI / 180) < 0 || hiz) one();
    // Liste bu arada yeniden çizildiyse aynı projenin yeni düğmesi bulunur
    (gelen?.isConnected ? gelen : gelen && $(`[data-k="${CSS.escape(gelen.dataset.k)}"]`))?.focus({ preventScroll: true });
};
document.addEventListener('click', e => { const d = e.target.closest('[data-k]'); if (d) ac(d.dataset.k, d); });
['pointerover', 'pointerleave'].forEach(t => liste.addEventListener(t, e => { const k = t === 'pointerover' && e.target.closest('[data-k]')?.dataset.k; $$('.sim', izgara).forEach(s => s.classList.toggle('isaret', s.dataset.k === k)); }));
new IntersectionObserver(([g]) => sahne.classList.toggle('disarda', !g.isIntersecting), { rootMargin: '0px 0px -45% 0px' }).observe(sahne);

/* ---- Projeleri yerleştir: öne çıkanlar soldaki listede ve telefonda, kalanlar alttaki listede ---- */
// Görseldeki baskın renk tonu; üstündeki beyaz çizim okunsun diye hep koyu döner
const renkBul = p => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
        try {
            const n = 32, t = Object.assign(document.createElement('canvas'), { width: n, height: n }).getContext('2d', { willReadFrequently: true });
            t.drawImage(img, 0, 0, n, n);
            const v = t.getImageData(0, 0, n, n).data, tonlar = new Float32Array(24);
            for (let i = 0; i < v.length; i += 4) {
                const [r, g, b] = [v[i], v[i + 1], v[i + 2]], m = Math.max(r, g, b), fark = m - Math.min(r, g, b);
                if (fark < 40) continue;
                tonlar[Math.floor((m === r ? ((g - b) / fark + 6) % 6 : m === g ? (b - r) / fark + 2 : (r - g) / fark + 4) * 4) % 24] += fark;
            }
            const enCok = Math.max(...tonlar), ton = tonlar.indexOf(enCok) * 15 + 7;
            if (enCok < 2400) return;
            p.r = bulunan[p.id] = `hsl(${ton} 58% ${ton > 40 && ton < 200 ? 26 : 38}%)`;
            $$(`[data-k="${CSS.escape(p.id)}"] .ik`).forEach(i => i.style.setProperty('--r', p.r));
        } catch { } // Görsel başka sunucudan okunamıyorsa nötr renk kalır
    };
    img.src = p.kapak[0].src;
};
const yerlestir = (el, html) => { const t = document.createElement('template'); t.innerHTML = html; if (t.innerHTML !== el.innerHTML) el.replaceChildren(t.content); };
const kur = satirlar => {
    H = [...satirlar.filter(p => p.featured), ...satirlar.filter(p => !p.featured)].map(uygulama);
    if (acik) acik = H.find(p => p.id === acik.id) || acik;
    vitrin = H.filter(p => p.one).slice(0, 6);
    yerlestir(izgara, cek(vitrin, p => `<button type="button" class="sim" data-k="${esc(p.id)}" aria-label="${esc(p.ad)} uygulamasını aç">${ikon(p)}<i>${esc(p.kisa)}</i></button>`));
    yerlestir(liste, cek(vitrin, p => `<li><button type="button" data-k="${esc(p.id)}">${ikon(p)}<b>${esc(p.kisa)}</b><span>${esc(p.tur)}</span></button></li>`));
    yerlestir(alt, cek(H.filter(p => !vitrin.includes(p)), p => `<button type="button" class="satir" data-k="${esc(p.id)}" data-type="${esc(p.cins)}"><b>${esc(p.ad)}</b><span>${esc(p.ozet)}</span><span>${esc(p.yil)}</span></button>`));
    H.filter(p => !BILINEN[p.id] && !bulunan[p.id] && p.kapak.length).forEach(renkBul);
};
kur(YEDEK);
// İlk ekranlar boş görünmesin diye önceden iner; veri tasarrufu açıksa beklenir
addEventListener('load', () => { if (!navigator.connection?.saveData) setTimeout(() => H.forEach(p => onyukle(p, 1)), 1200); });

/* ---- Açılış: ekranı kaplayan yüzey telefonun arkasıdır; logo yazılınca uzaklaşıp yerine oturur ve telefon döner ---- */
const acilis = async () => {
    const perde = $('.acilis'), yuz = $('.arka', perde), logo = $('.ony', perde), bekle = ms => new Promise(r => setTimeout(r, ms));
    const bitir = () => { perde.remove(); delete document.documentElement.dataset.acilis; yonel(360); };
    $('.ony', arka).classList.remove('yaz');
    if (getComputedStyle(perde).visibility === 'hidden') return bitir(); // betik çok geç indi, perde kendiliğinden kalktı
    perde.style.animation = 'none';
    perde.addEventListener('wheel', e => e.preventDefault(), { passive: false });
    // Dokunma, tuş ya da tekerlek beklemeyi keser. Yazı tipi beklenir ki telefonun yeri sonradan kaymasın
    const gec = new Promise(r => ['pointerdown', 'keydown', 'wheel'].forEach(t => addEventListener(t, r, { once: true })));
    const yazildi = logo.getAnimations({ subtree: true }).map(a => a.finished.catch(() => { }));
    await Promise.race([gec, Promise.all([...yazildi, Promise.race([document.fonts.ready, bekle(1500)])])]);
    const b = yuz.getBoundingClientRect(), s = arka.getBoundingClientRect(), sure = { duration: 760, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' };
    if (s.top > innerHeight - 80 || s.bottom < 80) await perde.animate({ opacity: 0 }, { ...sure, duration: 250 }).finished; // sayfa ortasında yenilendi
    else {
        logo.animate({ scale: [getComputedStyle(logo).scale, 1] }, sure); $('.mercek', perde).animate({ opacity: [0, 1] }, sure);
        await yuz.animate({ transform: ['none', `translate(${s.left - b.left}px,${s.top - b.top}px) scale(${s.width / b.width})`] }, sure).finished;
    }
    bitir();
};

if (!sakin) {
    ek.classList.add('uyku');
    if ('acilis' in document.documentElement.dataset) acilis(); else giris = setTimeout(() => yonel(360), 1450);
    addEventListener('scroll', kaydir, { passive: true }); addEventListener('resize', kaydir);
}
cizdir();

window.telefon = {
    kur, kapat,
    zemin: id => zemin(H.find(p => p.id === id)),
    // Menüden "Projeler" seçilince: telefon ön yüzüne döner, Ryu ne yapılacağını söyler
    goster: () => { kapat(); if (Math.cos(aci * Math.PI / 180) < .98) one(); soyle(0); },
};
})();
