# Panel "Liste" Görünümü Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax. Kodu Codex yazar (paketler sonda), Claude inceler, tarayıcıda dener ve commit atar.

**Goal:** Yönetim panelinin kokpit görünümünü silip yerine yan menülü, sakin "Liste" görünümünü koymak; panelin yaptığı işler aynı kalsın.

**Architecture:** İş yapan kod (`admin.js`, `draft-sync.js`, `writer*.js`, `sync.js`) korunur, `space.js`, `space.css`, `hud.css` silinir. Satır çizimi ve metinler sınanabilir saf bir modüle (`view-core.js`) taşınır. Panel, girişsiz ve gerçek veriye bağlanmadan, sahte veri veren yerel bir sunucuda denenir.

**Tech Stack:** Düz HTML/CSS/JS (derleme yok), Supabase JS 2.45.4, `node --test` (Node 24), Pillow (simgeler), Supabase Edge Functions (Deno).

**Spec:** `docs/superpowers/specs/2026-12-26-panel-liste-gorunumu-design.md`. Görsel kaynak: taslaktaki "1. Liste".

## Global Constraints
- Yazı tipi yalnızca Instrument Sans; kod alanlarında `'Cascadia Code',Consolas,ui-monospace,monospace`.
- Renkler `light-dark(gündüz, gece)`: `--bg` #fff/#101315, `--surface` #eef1f2/#181c1f, `--border` #dce1e3/#2b3135, `--text` #12181b/#f0f3f4, `--muted` #566067/#a4aeb4, `--accent` #0a7177/#3fdada, `--danger` #b3261e/#ff9a8f. `light-dark` tanımayan tarayıcı için `style.css`'teki `@supports not` yedeği.
- Köşe 5 px, çizgi 1 px. Gölge yalnızca açılan menü, pencere ve Nova'da.
- Metin en az 14 px (telefon alt çubuğu 13), yazı alanı 16, dokunma alanı en az 44 px. Büyük harfli başlık yok.
- Kendiliğinden hareket yok; geçişler en çok 200 ms, `prefers-reduced-motion` açıksa hiç.
- Telefon eşiği 820 px, Nova'nın sütun olduğu eşik 1180 px. İçerik en çok 860 px, düzenleyiciler 1200 px.
- `#haberler #projeler #blog #kaynaklar #bildirimler` adresleri ve form alanı adları değişmez.
- Dokunulmaz: `draft-sync.js`, `writer-core.js`, `sync.js`, `supabase/migrations`, `send-push`, `fetch-news`, `fetch-events`, ana site dosyaları.
- Dışarıdan gelen her metin `esc`, her adres `safeUrl` üzerinden basılır. Depoya gerçek e-posta, anahtar ya da haber verisi girmez.
- Arayüz metinleri Türkçe, cümle düzeninde.

## Review Focus
1. Haberi açıp hemen Kaydet'e basmak: kayıt "kaydedildi" kalır, geciken "okundu" yazısı onu ezmez. (Task 2, 4)
2. Akıştan gelen `<img onerror>` başlık ya da `javascript:` adres: metin olarak görünür, bağlantı çalışmaz. (Task 2)
3. Merkezde eski tercihleri (renk, `sfx: true`, `motion`) olan hesap: sesler kapalı açılır, Nova'nın adı ve hızı korunur. (Task 3)
4. Kaydedilmemiş proje değişikliğiyle menüden sayfa değiştirip uyarıda vazgeçmek: sayfa, adres ve menü işareti yerinde kalır. (Task 3)
5. Nova kapalıyken Ctrl+Boşluk ve "Hey Nova": ikisi de çalışır ve Nova'yı açar. (Task 6)

## Planda verilen küçük kararlar
- Menüdeki sayı ile sayfadaki "okunmamış" aynı sayıdır (bugün rozet yalnızca son 24 saati sayıyor). 99'dan büyükse menüde "99+".
- Zamanlar açık yazılır: "12 dakika önce", "3 saat önce", "2 gün önce".
- Menü, sayı ve alt bağlantılar sayfada birer kez bulunur; bilgisayar ve telefon farkı yalnızca CSS'tir.

---

### Task 1: Sahte veriyle çalışan deneme sunucusu

**Files:** Create `tests/panel-sunucu.mjs`, `tests/sahte-supabase.js`; Modify `.claude/launch.json` (ad `panel-ornek`, `node tests/panel-sunucu.mjs`, port 5520)

**Interfaces — Produces:**
- `http://localhost:5520/admin/`: girişli açılan panel. `?giris` giriş ekranı, `?bos` bütün tablolar boş, `?eski` merkezde `hud: {h:25,l:0.7,c:0.21,name:"Atlas",rate:1.2,speak:true,sfx:true,motion:true}`.
- `window.__yazilan`: `{ table, op, values, filters }[]`, her yazma bittiği sırayla.
- `sahte-supabase.js` dışa verir: `createClient()`; `from()` zinciri (`select insert update delete upsert eq neq gt gte or contains order range limit single maybeSingle`), `rpc`, `functions.invoke`, `auth.*`, `storage`. Süzme ve sıralama gerçekten uygulanır, `or` hepsini geçirir.

- [ ] Sunucuyu yaz: yalnızca 127.0.0.1'i dinler, depo kökünü verir. `/admin/admin.js` içindeki jsdelivr Supabase içe aktarımını `/tests/sahte-supabase.js` ile, `supabase-config.js` içindeki adres ve anahtarı `http://127.0.0.1:5520/yok` ve `sahte` ile değiştirir. İçe aktarım satırı bulunamazsa 500 döner; gerçek sunucuya asla bağlanılmaz.
- [ ] Örnek veri: 45 haber (sayfa boyu 40), biri başlığı `<img src=x onerror=alert(1)>` ve adresi `javascript:alert(1)`; 3 etkinlik (7 gün sonra, tarihsiz, `ctftime`); 2 rapor (bugünkü okunmamış, özeti 600 karakter); 9 proje; 4 yazı; 4 ilgi alanı; 5 kaynak (biri hatalı); 2 cihaz; 3 bildirim. E-posta `ornek@ornek.test`.
- [ ] `news_items` güncellemesinde `read` 150 ms, diğerleri 10 ms gecikir (Review Focus 1).
- [ ] Bugünkü panel bu sunucuda açılıyor, konsolda hata yok, ağ kaydında `supabase.co` yok.
- [ ] Commit: `Panel: sahte veriyle yerel deneme sunucusu`

### Task 2: Satırlar ve metinler (`view-core.js`)

**Files:** Create `admin/view-core.js`; Test `tests/view-core.test.mjs` (`writer-core.test.mjs`'teki `data:` yükleme biçimiyle)

**Interfaces — Produces:**
- `KIND_LABELS`, `esc(v): string`, `safeUrl(u): string` (yalnızca http/https; değilse `"#"`)
- `timeAgo(iso, now = Date.now()): string`
- `statusLine({ unread, last }, now): string`
- `filterLabel({ interest, sort, relevant }): string`
- `newsRowHtml(n, now): string`, `eventRowHtml(e, today, now): string`
- `projectRowHtml(p, i, total, siteRoot): string`, `postRowHtml(p, now): string`
- `statusQueue(write): (id, status) => Promise` (aynı kaydın yazmalarını sıraya koyar)

Satır yapısı: `.item[data-id]` içinde `button.row[data-act="toggle"][aria-expanded="false"]` ve `.item-body[hidden]`. Haber gövdesinde `data-act="open|save|draft|dismiss"`. Etkinlikte `data-id` ve bu düğmeler yok, yalnızca "Etkinliği aç". Projede `button.row[data-edit]` ve yanında `[data-move="-1|1"]`; yazıda `button.row[data-edit]` ve yayındaysa `a` "Görüntüle". Düğme içinde düğme olmaz.

- [ ] Sınamaları yaz. Sabitler: `NOW = Date.parse("2026-12-26T12:00:00Z")`, `ago(sn)` NOW'dan o kadar saniye öncesinin ISO yazısı, `HABER` ve `ETKINLIK` `news_feed` ve `events` sütunlarıyla birer örnek kayıt.

```js
test("durum satırı", () => {
    assert.equal(statusLine({ unread: 6, last: ago(12 * 60) }, NOW), "6 okunmamış, son güncelleme 12 dakika önce");
    assert.equal(statusLine({ unread: 0, last: null }, NOW), "Okunmamış haber yok, henüz güncellenmedi");
});
test("süzgeç yazısı", () => {
    assert.equal(filterLabel({ interest: null, sort: "rank", relevant: true }), "Süzgeç");
    assert.equal(filterLabel({ interest: "Flutter", sort: "new", relevant: false }), "Süzgeç: Flutter, en yeni, ilgisizler dahil");
});
test("yabancı metin ve adres zararsız", () => {
    const html = newsRowHtml({ ...HABER, title: "<img src=x onerror=alert(1)>", url: "javascript:alert(1)" }, NOW);
    assert.ok(!html.includes("<img") && !html.includes("javascript:"));
});
test("okunmuş ve kaydedilmiş satır", () => {
    assert.match(newsRowHtml({ ...HABER, status: "read" }, NOW), /class="item is-read"/);
    assert.match(newsRowHtml({ ...HABER, status: "saved" }, NOW), /is-saved[\s\S]*Kaydedildi/);
});
test("etkinlik günü", () => {
    assert.match(eventRowHtml({ ...ETKINLIK, deadline: "2027-01-02" }, "2026-12-26", NOW), /2 Oca[\s\S]*son başvuruya 7 gün/);
    assert.match(eventRowHtml({ ...ETKINLIK, deadline: "2026-12-26" }, "2026-12-26", NOW), /son başvuru bugün/);
    assert.match(eventRowHtml({ ...ETKINLIK, source: "ctftime", deadline: "2027-01-02" }, "2026-12-26", NOW), /başlamasına 7 gün/);
});
test("aynı kaydın yazmaları sırayla, son istek kazanır", async () => {
    const done = [];
    const set = statusQueue((id, s) => new Promise(r => setTimeout(() => { done.push(s); r(); }, s === "read" ? 30 : 1)));
    await Promise.all([set(1, "read"), set(1, "saved")]);
    assert.deepEqual(done, ["read", "saved"]);
});
test("hatalı yazma sıradakini durdurmaz", async () => {
    const set = statusQueue((id, s) => s === "read" ? Promise.reject(new Error("x")) : Promise.resolve(s));
    await assert.rejects(set(1, "read"));
    await set(1, "saved");
});
```

- [ ] `node --test tests/view-core.test.mjs` kırmızı, modülü yaz, yeşil. İlk ve son projede ilgili sıralama oku `disabled`.
- [ ] Commit: `Panel: satır çizimi ve metinler ayrı modülde, sınamalı`

### Task 3: İskelet, menü, tema, ayarlar, giriş

**Files:** Delete `admin/space.js`, `admin/space.css`, `admin/hud.css`; Rewrite `admin/index.html` iskeleti, `admin/admin.css`; Modify `admin/hud.js`, `admin/sfx.js` (yalnızca `settings.sounds === true` iken çalar), `admin/admin.js` (`route`, `toTop`); Test `tests/panel-iskelet.test.mjs`

**Interfaces — Produces:**
- `window.HUD = { settings, set(patch), setTheme(v), appVisible, openSettings }`. `setTheme("gunduz"|"gece"|"cihaz")` sırasıyla "Gündüz", "Gece", "Cihaza uygun" döndürür, tanımadığında `null`. `ony-tema` anahtarına `light`/`dark` yazar, `cihaz` anahtarı siler.
- Ayar varsayılanları `{ name: "Nova", voice: "", rate: 1, speak: true, sounds: false, wake: false }`; merkeze giden `name rate speak sounds`. Eski `h l c sfx motion` okunmaz.
- `hud:app` ve `hud:change` olayları aynı kalır. `.side-nav a[data-view]` ve `.current` kalır (asistan okuyor), açık sayfaya `aria-current="page"` eklenir.
- Nova'yı açan düğmeler `[data-nova-open]`; işlevleri Task 6'da bağlanır.
- Task 6'ya kadar geçici: `#ai` ve içindeki kimlikler durur, `HUD.presets = []` ve `HUD.setColor = () => null` bırakılır (yoksa `assistant.js` yüklenirken hata verir). Nova'nın bu arada girişte açık gelmesi beklenen durumdur.

- [ ] İskelet sınamasını yaz: (a) `admin.js`, `hud.js`, `assistant.js`, `writer.js` içinde `/(?:\$|show)\(\s*["'`]#([\w-]+)/g` ile bulunan her kimlik ve `pushEnable pushDisable pushTest` sayfada var; (b) silinen üç dosya yok; (c) `index.html` içinde `space.`, `hud.css`, `Chakra`, `Exo`, `JetBrains`, `Sektör`, `S·0` geçmiyor; (d) `admin.css` ve `writer.css` içinde `infinite`, `uppercase`, `text-shadow` geçmiyor. (`writer.css` yalnızca değişken adlarına uydurulur, görünümü Task 5'te.)
- [ ] İskeleti ve stilleri yaz: bilgisayarda 232 px sabit yan menü, telefonda üst satır ve alt çubuk; `env(safe-area-inset-*)` boşlukları; klavye açılınca (`visualViewport`) alt çubuk gizli. Sayfa normal kayar, `toTop()` pencereyi kaydırır.
- [ ] Tema: `<head>`'de sitedeki tek satırlık ön boyama kodu, `theme-color` güncellemesi, cihaz teması ve başka sekmedeki değişiklik (`storage` olayı) izlenir.
- [ ] Giriş, yeni şifre, bilgi mesajı, çakışma penceresi ve Ayarlar yeni görünümde. Oturum denetlenirken yalnızca durağan logo.
- [ ] `node --test tests/*.test.mjs` yeşil.
- [ ] Tarayıcı: `?eski` ile açınca Nova'nın adı "Atlas", hız 1,2, ses efektleri kapalı. Projede alan değiştirip Blog'a basınca uyarı çıkar; vazgeçince `#projeler` ve menü işareti kalır. Tema üç seçenekte de sayfa yenilenince korunur ve ana siteyle aynıdır.
- [ ] Commit: `Panel: yan menülü sade iskelet, gündüz ve gece teması; kokpit kaldırıldı`

### Task 4: Haber Ağı

**Files:** Modify `admin/index.html` (haberler bölümü), `admin/admin.js` (`loadNewsStats`, `refreshNewsBadge`, `loadNews`, `loadEvents`, `showReport`, liste tıklamaları), `admin/admin.css`

**Interfaces — Consumes:** Task 2'nin bütün haber ve etkinlik işlevleri. `admin.js`'teki `esc`, `timeAgo`, `KIND_LABELS` kopyaları silinip oradan alınır.

- [ ] `#newsStats` tek satırlık `<p>` olur. Tek sorguyla bulunan okunmamış sayısı hem buraya hem `#newsBadge`'e yazılır; açma, kaydetme, gizleme ve "Tümünü okundu say" sonrası ikisi birlikte yenilenir.
- [ ] Rapor: kapalı gelir, okunmadıysa `#reportNew` ("Yeni") görünür; `#reportDetails` açılınca okundu yazılır (`reportsRead`). Özet telefonda 4 satırla sınırlı, rapor açıkken sınırsız.
- [ ] `#interestChips`, `#newsSort`, `#newsRelevant` kimlikleriyle birlikte `<details id="newsFilter">` içine girer; başlığı `filterLabel` yazar. Etkinliklerde gizli.
- [ ] Satır açma: aynı anda tek satır. Açılan haber okunmamışsa `read` yazılır; `saved` olan `saved` kalır. Bütün durum yazmaları `statusQueue` üzerinden gider. Hata olursa mesaj çıkar, satır eski hâline döner.
- [ ] Tarayıcı: bir haberi açıp hemen Kaydet'e bas; `__yazilan` sırası `read`, `saved`. "Daha fazla göster" 5 haber daha getirir. `?bos` ile rapor gizli, liste boş mesajı gösterir. Zararlı örnek satır düz metin görünür.
- [ ] Tarayıcı: 390×844 ve 1440×860'ta rapor başlığı ve ilk haberin başlığı kaydırmadan görünür.
- [ ] Commit: `Haber Ağı: tek liste, yerinde açılan kayıtlar, süzgeç`

### Task 5: Projeler, Blog, Kaynaklar, Bildirimler, yazma ekranı

**Files:** Modify `admin/index.html`, `admin/admin.js` (yalnızca `openProjectList`, `openPostList`, `loadSources`, `loadDevices`, `loadNotifyLog` çizimleri ve satır tıklamaları), `admin/admin.css`, `admin/writer.css`

**Interfaces — Consumes:** `projectRowHtml`, `postRowHtml`.

- [ ] Proje ve yazı listeleri Task 2 satırlarını kullanır. Satır düzenleyiciyi açar; oklar ve "Görüntüle" açmaz. `#postBackups` listenin üstünde kalır.
- [ ] Düzenleyiciler: form ve önizleme bilgisayarda yan yana, 1100 px altında alt alta; alan adları aynı.
- [ ] Kaynak, cihaz ve bildirim kayıtları telefonda satır düzeninde, yana kaymadan; bütün denetimler (etkin, tür, ağırlık, test, sil) görünür.
- [ ] Yazma ekranı yeni renk ve yazı tipiyle; davranışı ve `writer.js` değişmez.
- [ ] Tarayıcı: bir projeyi yukarı taşı, `__yazilan` içinde `sort_order` güncellemesi. Yeni yazıya metin yaz, sayfa değiştir, geri dön: yazı duruyor. Çakışma penceresi açılıp iki seçenek de çalışıyor.
- [ ] Commit: `Panel: proje, blog, kaynak ve bildirim sayfaları yeni görünümde`

### Task 6: Nova

**Files:** Modify `admin/index.html` (`#ai`), `admin/assistant.js`, `admin/admin.css`, `supabase/functions/assistant/index.ts`, `supabase/README.md` (Panel asistanı ve tercihler bölümleri); Test `tests/panel-iskelet.test.mjs`

**Interfaces — Consumes:** `HUD.setTheme`, `HUD.appVisible`, `[data-nova-open]`.
- Kalır: `#aiLog #aiInterim #aiForm #aiInput #aiMic #aiStatus #aiHints`, `[data-sheet-close]`. Gider: `#aiHexBtn #aiHex #aiLogBtn #aiTalk #aiOpts #conOptsBtn #conPagesBtn #consoleToggle #pageChips`.

- [ ] Sınamaya ekle: `assistant.js` içinde `SPACE`, `aiHex`, `requestAnimationFrame`, `S.motion`, `set_color` geçmiyor; `ACTION_TYPES` içinde `set_theme` var, `set_color` yok.
- [ ] Yerleşim: 1180 px üstünde 360 px'lik üçüncü sütun, 821-1180 arasında sağdan üstte açılan bölme, telefonda tam ekran. Girişte kapalı. Task 3'teki geçici `HUD.presets` ve `HUD.setColor` silinir.
- [ ] `ai.hidden` artık "Nova kapalı" demektir. Panelin açık olup olmadığını soran yerler (`startWake`, klavye, `onApp`) `HUD.appVisible`'a bakar. Komut gelince Nova açılır; Esc önce konuşmayı keser, sonra kapatır; kapanınca odak açan düğmeye döner.
- [ ] Durum yazıları: "Hazır", "Dinliyor", "Düşünüyor", "Konuşuyor". Hazır komutlar aynı dört tane. Selamlama: `Merhaba, ben ${S.name}. Konuş düğmesine basabilir ya da yazabilirsin. Neler yapabildiğimi görmek için "Ne yapabilirsin?" de.`
- [ ] `set_color` yerine `set_theme` (değerler `gunduz`, `gece`, `cihaz`); `overview` ve `reset_layout` silinir; `rotate` menü sırasında önceki ya da sonraki sayfaya gider. Yardım metni ve sesli özeti buna göre düzeltilir. Edge function'daki istem satırı: `- set_theme: panelin temasını değiştir. value: gunduz | gece | cihaz`.
- [ ] Tarayıcı, yazarak: "gece temasına geç", "gündüz moduna geç", "temayı cihaza uydur" temayı değiştirir; "iyi geceler" değiştirmez; "sonraki sayfa" `#projeler`'e, "haberlere git" `#haberler`'e götürür.
- [ ] Tarayıcı: Nova kapalıyken Ctrl+Boşluk açar. "Hey Nova" açık ve Nova kapalıyken dinleme sürer (durum: `"Hey Nova" bekleniyor`).
- [ ] Commit: `Nova: sade yan bölme, tema komutları`

### Task 7: Simge, son denetim, yayın hazırlığı

**Files:** Modify `admin/icons/make-icons.py` ve ürettiği beş PNG, `admin/manifest.webmanifest`, `admin/index.html` (sürüm ekleri)

- [ ] Simge: #101315 zeminde #f0f3f4 ony logosu, düz renk; rozet saydam zeminde beyaz. Çizim, 238×122'lik alanda kalınlık 20, uçlar düz: o = merkez (40,40) yarıçap 30 çember; ny = (108,80)→(108,40), (138,40) çevresinde üstten yarım çember, (198,40) çevresinde alttan yarım çember, (228,0)→(228,82), (198,82) çevresinde sağdan alta çeyrek çember, (198,112)→(188,112). Maskelenebilir simgede logo ortadaki %80'in içinde.
- [ ] Manifest renkleri #101315, simge sürümü `v=3`, manifest `v=4`; `id`, `scope`, adlar aynı. Değişen her dosyanın `?v=` sayısı bir artar.
- [ ] Denetim tablosu (390×844 ve 1440×860, gündüz ve gece): giriş, beş sayfa, iki düzenleyici, yazma ekranı, Ayarlar, Nova. Yana taşma 0, konsol hatası 0, kontrast en az 4,5:1, yalnız klavyeyle ulaşılıyor ve odak görünüyor.
- [ ] `node --test tests/*.test.mjs` tamamı yeşil; `git diff` içinde dokunulmayacak dosya yok.
- [ ] Kod incelemesi (Claude) ve düzeltmeler. Commit: `Panel: ony simgesi ve son düzeltmeler`

## Paketler (Codex)
Aynı dosyalara dokundukları için sırayla. Her paketten sonra Claude farkı okur, sınamaları çalıştırır, tarayıcıda dener ve commit atar; paket başına en fazla bir düzeltme turu.
1. Task 1 ve 2 (`normal`)
2. Task 3 (`normal`)
3. Task 4 ve 5 (`normal`)
4. Task 6 ve 7 (`normal`)

## Yayın (her biri kullanıcının ayrı onayıyla)
1. `yedek-2026-12-26-dijital-panel` etiketi (bugünkü `main`), push ve PR.
2. Kullanıcı gerçek hesabıyla dener.
3. PR birleştirme ve `supabase functions deploy assistant` birlikte.
