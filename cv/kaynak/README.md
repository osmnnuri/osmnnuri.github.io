# Özgeçmiş kaynakları

`cv/` klasöründeki PDF'ler bu klasördeki HTML dosyalarından üretilir. Sitedeki özgeçmiş
düğmeleri de aynı HTML dosyalarını web görünümü olarak açar; `cv.css` içindeki
`@media screen` kuralları yalnızca bu görünümü etkiler.

- `Osman-Nuri-Yasar-Ozgecmis-TR.html` → `../Osman-Nuri-Yasar-Ozgecmis-TR.pdf`
- `Osman-Nuri-Yasar-CV-EN.html` → `../Osman-Nuri-Yasar-CV-EN.pdf`
- `cv.css` → ortak stil (A4, IBM Plex Sans + Source Serif 4)

## PDF'i yeniden üretmek

İçeriği HTML'de düzenle, sonra Chrome ile A4 olarak yazdır:

1. HTML dosyasını Chrome'da aç.
2. `Ctrl + P` → Hedef: **PDF olarak kaydet**, Kağıt: **A4**, Kenar boşlukları: **Varsayılan**.
3. "Diğer ayarlar"da **Arka plan grafikleri** açık, **Üstbilgi ve altbilgi** kapalı olsun.
4. Aynı adla `cv/` klasörüne kaydet.

Özgeçmiş tek A4 sayfadır; yazdırma ölçüleri `cv.css` içindeki `@media print` kurallarındadır.
İçerik eklersen PDF'in tek sayfada kaldığını kontrol et.
Komut satırından da üretilebilir:

```bash
chrome --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf=../Osman-Nuri-Yasar-Ozgecmis-TR.pdf Osman-Nuri-Yasar-Ozgecmis-TR.html
```
