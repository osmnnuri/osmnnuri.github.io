-- Etkinlik bildirimi: events-digest fonksiyonu günde bir kez yeni etkinlikleri Telegram'a yollar.

create table public.events (
    id bigint generated always as identity primary key,
    source text not null,
    external_id text not null,
    kind text not null,
    title text not null,
    url text not null,
    location text not null default '',
    dates text not null default '',
    deadline date,
    first_seen_at timestamptz not null default now(),
    sent_at timestamptz,
    unique (source, external_id)
);

alter table public.events enable row level security;

create policy "Yönetici etkinlikleri okur" on public.events
    for select to authenticated using ((select public.is_admin()));

revoke all on public.events from anon;
revoke insert, update, delete on public.events from authenticated; -- yazma yalnızca fonksiyondan

create or replace function public.trigger_events_digest()
returns bigint
language sql
security definer
set search_path = ''
as $$
    select net.http_post(
        url := 'https://bwwdthjkhnjmxoifwoiz.supabase.co/functions/v1/events-digest',
        headers := jsonb_build_object(
            'Content-Type', 'application/json',
            'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'news_cron_secret')
        ),
        body := '{}'::jsonb,
        timeout_milliseconds := 140000
    );
$$;

revoke execute on function public.trigger_events_digest() from public, anon, authenticated;

-- 06:00 UTC = Türkiye saati 09:00
select cron.schedule('events-digest-daily', '0 6 * * *', 'select public.trigger_events_digest()');
