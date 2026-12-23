# Etkinlik Telegram Bildirimi Implementation Plan

> **Not (2026-12-23):** Kapsam değişti; Telegram gönderimi çıkarıldı, fonksiyon `fetch-events` oldu ve sonuçlar panelde gösteriliyor. Aşağısı ilk planın kaydıdır.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Yeni hackathon, yarışma ve etkinlikleri günde bir Telegram mesajıyla göndermek.

**Architecture:** Tek edge function (`events-digest`) üç kaynağı çeker, `events` tablosuna ekler, gönderilmemişleri Telegram'a yollar. Ayrıştırma ve biçimleme saf fonksiyonlar olarak `lib.ts`'te; `pg_cron` günde bir çağırır.

**Tech Stack:** Supabase Edge Functions (Deno, TypeScript), Postgres, `node --test` (Node 24, `.ts` doğrudan içe aktarılır).

**Spec:** `docs/superpowers/specs/2026-12-23-etkinlik-telegram-design.md`

## Global Constraints
- Kaynaklar: Devpost, CTFtime, Coderspace. Online (her yer) veya Türkiye'de yüz yüze.
- Günde bir mesaj, yalnızca yeni; yeni yoksa mesaj yok.
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` yalnızca Supabase secret.
- Bir kaynağın bozulması diğerlerini durdurmaz.
- Haber ve web bildirimi davranışı değişmez.

## Review Focus
- İlk çalıştırmada 150+ etkinlik: mesajda en çok 15, kalanı sonraki günlere.
- Yılsız Coderspace tarihi ("4 Ocak", Aralık'ta) bir sonraki yıla gitmeli.
- Başvurusu kapanmış ya da tarihi geçmiş etkinlik gönderilmemeli.
- Başlıkta `<`, `&` Telegram HTML'ini bozmamalı.
- Telegram hatasında etkinlik "gönderildi" sayılmamalı.

---

### Task 1: Ayrıştırma ve mesaj (`lib.ts`)

**Files:** Create `supabase/functions/events-digest/lib.ts`, Test `tests/events.test.mjs`

**Interfaces — Produces:**
- `type Event = { source: "devpost"|"ctftime"|"coderspace"; external_id: string; kind: string; title: string; url: string; location: string; dates: string; deadline: string|null }` (`deadline`: `YYYY-MM-DD`)
- `parseDevpost(json: unknown): Event[]` (davetliye özel ve Türkiye dışı yüz yüze elenir)
- `parseCtftime(json: unknown): Event[]` (`onsite` ise yalnız Türkiye)
- `parseCoderspace(html: string, now: Date): Event[]` (kapalı kartlar, Coderspace Pro ve Türkiye dışı elenir; JSON-LD'den online/şehir)
- `buildMessage(events: Event[], remaining: number): string`
- `MAX_PER_MESSAGE = 15`

- [ ] Testleri yaz, `node --test tests/events.test.mjs` ile kırmızı gör
- [ ] `lib.ts`'i yaz, yeşil gör
- [ ] Commit

### Task 2: Tablo, fonksiyon, zamanlama

**Files:** Create `supabase/functions/events-digest/index.ts`, `supabase/migrations/0011_events_digest.sql`; Modify `supabase/config.toml`, `supabase/README.md`

**Interfaces — Consumes:** Task 1.
- `events` tablosu: `unique (source, external_id)`, `first_seen_at`, `sent_at`; RLS açık, yalnız yönetici okur.
- Yetki: mevcut `x-cron-secret` / `check_cron_secret`.
- Sıra: çek → `upsert` (çakışmada `sent_at` korunur) → `sent_at is null` ve süresi geçmemiş, en yakın tarihten 15 tanesi → Telegram `sendMessage` (HTML) → yalnız `ok` ise `sent_at`.
- Secret yoksa: çeker, göndermez, `{"telegram":"ayarlı değil"}` döner.
- Cron: `0 6 * * *` (Türkiye 09:00).

- [ ] Migration, fonksiyon, config, README
- [ ] Gerçek kaynaklarla ayrıştırıcıları çalıştırıp örnek mesajı kontrol et
- [ ] Commit

Yayına alma (migration + deploy) ve secret'lar kullanıcı onayıyla / kullanıcı tarafından.
