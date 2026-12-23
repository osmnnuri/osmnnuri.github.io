# Etkinlik bildirimi (Telegram) tasarımı

Durum: 2026-12-23'te onaylandı. Aynı gün kapsam değişti: şimdilik etkinlikler yalnızca toplanıp panelde (Haber Ağı → Etkinlikler) gösterilecek; Telegram sonraya kaldı.

## Amaç
Hackathon, yarışma ve etkinlikleri otomatik toplayıp Telegram'dan göndermek; başvuru tarihini kaçırmadan katılabileceklerini görmek.

## Kapsam
- Kaynaklar: Devpost (hackathon), CTFtime (siber güvenlik yarışmaları), Coderspace (Türkiye).
- Filtre: her yerden online etkinlikler ve Türkiye'de yüz yüze olanlar.
- Gönderim: günde bir Telegram mesajı, yalnızca yeni çıkanlar. Aynı etkinlik iki kez gelmez; yeni yoksa mesaj yok.
- Her etkinlikte: tür, ad, yer (online/şehir), tarih ya da son başvuru, bağlantı.

## Kapsam dışı
WhatsApp, panelde yeni ekran, haber akışının ve web bildirimlerinin davranışını değiştirmek, hatırlatma mesajları.

## Yaklaşımlar
1. **Mevcut Supabase'e eklemek (seçildi):** yeni bir edge function ve tablo, `pg_cron`, mevcut cron anahtarı. Ücretsiz, ayrı sunucu yok.
2. GitHub Actions zamanlanmış betik: kurulumu basit, ama "gönderildi" bilgisini saklamak için depoya yazmak gerekir.
3. Kanal olarak WhatsApp: resmi yol Meta işletme hesabı, ayrı numara ve onaylı şablon istiyor; Telegram seçildi.

## Kısıtlar
- Bot anahtarı yalnızca Supabase secret'ı olur, depoya ve sohbete yazılmaz; botu ve anahtarı kullanıcı oluşturur.
- Devpost uç noktası belgelenmemiş, Coderspace HTML sayfasından okunuyor: bir kaynağın bozulması diğerlerini durdurmamalı.

## Yapana bırakılan
Tablo şeması, gönderim saati, mesaj biçimi, ayrıştırma ayrıntıları.
