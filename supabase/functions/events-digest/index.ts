// Günlük etkinlik özeti: Devpost, CTFtime ve Coderspace'ten etkinlikleri çeker, yenilerini Telegram'a yollar.
// Çağıran: günlük pg_cron görevi (x-cron-secret).
// Secret'lar: `supabase secrets set TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=...`
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { buildMessage, type Event, MAX_PER_MESSAGE, parseCoderspace, parseCtftime, parseDevpost } from "./lib.ts";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
});
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN");
const CHAT_ID = Deno.env.get("TELEGRAM_CHAT_ID");
const DEVPOST_MAX_PAGES = 20;
const CTF_WINDOW_DAYS = 45;

const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

async function get(url: string): Promise<Response> {
    const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; OnyPortfolyoHaberAgi/1.0)" },
        signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
}

const sources: Record<string, () => Promise<Event[]>> = {
    async devpost() {
        const out: Event[] = [];
        for (let page = 1; page <= DEVPOST_MAX_PAGES; page++) {
            const body = await (await get(
                `https://devpost.com/api/hackathons?status%5B%5D=upcoming&status%5B%5D=open&page=${page}`,
            )).json();
            out.push(...parseDevpost(body));
            if (!body.hackathons.length || page * body.meta.per_page >= body.meta.total_count) break;
        }
        return out;
    },
    async ctftime() {
        const start = Math.floor(Date.now() / 1000);
        const finish = start + CTF_WINDOW_DAYS * 86400;
        return parseCtftime(await (await get(`https://ctftime.org/api/v1/events/?limit=100&start=${start}&finish=${finish}`)).json());
    },
    async coderspace() {
        return parseCoderspace(await (await get("https://coderspace.io/etkinlikler/")).text(), new Date());
    },
};

async function authorized(req: Request): Promise<boolean> {
    const secret = req.headers.get("x-cron-secret");
    if (!secret) return false;
    const { data, error } = await db.rpc("check_cron_secret", { p_secret: secret });
    if (error) console.error("check_cron_secret hatası:", error.message);
    return data === true;
}

async function sendTelegram(text: string): Promise<void> {
    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML", link_preview_options: { is_disabled: true } }),
        signal: AbortSignal.timeout(15000),
    });
    // Hata metnine istek adresi (dolayısıyla bot anahtarı) yazılmaz
    if (!res.ok) throw new Error(`Telegram HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

Deno.serve(async (req) => {
    if (req.method !== "POST") return json({ error: "Yalnızca POST" }, 405);
    if (!(await authorized(req))) return json({ error: "Yetkisiz" }, 401);

    const found: Record<string, number | string> = {};
    await Promise.all(Object.entries(sources).map(async ([name, load]) => {
        try {
            const rows = await load();
            found[name] = rows.length;
            if (!rows.length) return;
            // sent_at ve first_seen_at gönderilmediği için mevcut satırlarda korunur
            const unique = [...new Map(rows.map((r) => [r.external_id, r])).values()];
            const { error } = await db.from("events").upsert(unique, { onConflict: "source,external_id" });
            if (error) throw new Error(error.message);
        } catch (e) {
            found[name] = `hata: ${(e as Error).message}`;
            console.error(name, e);
        }
    }));

    if (!BOT_TOKEN || !CHAT_ID) return json({ found, telegram: "ayarlı değil" });

    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
    const { data, count, error } = await db.from("events")
        .select("*", { count: "exact" })
        .is("sent_at", null)
        .or(`deadline.is.null,deadline.gte.${today}`)
        .order("deadline", { ascending: true, nullsFirst: false })
        .limit(MAX_PER_MESSAGE);
    if (error) return json({ found, error: error.message }, 500);
    if (!data.length) return json({ found, sent: 0 });

    try {
        await sendTelegram(buildMessage(data as Event[], (count ?? data.length) - data.length));
    } catch (e) {
        console.error(e);
        return json({ found, error: (e as Error).message }, 502);
    }
    const { error: markError } = await db.from("events").update({ sent_at: new Date().toISOString() })
        .in("id", data.map((r) => r.id));
    if (markError) return json({ found, error: markError.message }, 500);
    return json({ found, sent: data.length });
});
