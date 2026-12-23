// Etkinlik ağı: Devpost, CTFtime ve Coderspace'teki açık etkinlikleri events tablosuna yazar.
// Çağıranlar: günlük pg_cron görevi (x-cron-secret) veya paneldeki yönetici (JWT).
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { type Event, parseCoderspace, parseCtftime, parseDevpost } from "./lib.ts";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
});
const DEVPOST_MAX_PAGES = 20;
const CTF_WINDOW_DAYS = 45;

const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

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
    if (secret) {
        const { data, error } = await db.rpc("check_cron_secret", { p_secret: secret });
        if (error) console.error("check_cron_secret hatası:", error.message);
        return data === true;
    }
    // Paneldeki yönetici: JWT'yi doğrula, e-postası onaylı ve admins tablosunda mı bak (is_admin() ile aynı kural).
    // Anon anahtarına bağlı değildir; eski API anahtarları kapatılsa da çalışır.
    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    if (!token) return false;
    const { data: { user }, error: userError } = await db.auth.getUser(token);
    if (userError || !user?.email || !user.email_confirmed_at) {
        if (userError) console.error("Oturum doğrulanamadı:", userError.message);
        return false;
    }
    const { data: admins, error } = await db.from("admins").select("email");
    if (error) {
        console.error("admins okunamadı:", error.message);
        return false;
    }
    const email = user.email.toLowerCase();
    return (admins ?? []).some((a) => String(a.email).toLowerCase() === email);
}

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
    if (req.method !== "POST") return json({ error: "Yalnızca POST" }, 405);
    if (!(await authorized(req))) return json({ error: "Yetkisiz" }, 401);

    const seenAt = new Date().toISOString();
    const found: Record<string, number | string> = {};
    await Promise.all(Object.entries(sources).map(async ([name, load]) => {
        try {
            const rows = await load();
            found[name] = rows.length;
            if (!rows.length) return; // boş yanıt bozukluk olabilir: eldekiler silinmez
            // first_seen_at gönderilmediği için mevcut satırlarda korunur
            const unique = [...new Map(rows.map((r) => [r.external_id, { ...r, last_seen_at: seenAt }])).values()];
            const { error } = await db.from("events").upsert(unique, { onConflict: "source,external_id" });
            if (error) throw new Error(error.message);
            // Kaynakta artık listelenmeyen (kapanan, biten) etkinlikler kaldırılır
            const { error: cleanError } = await db.from("events").delete().eq("source", name).lt("last_seen_at", seenAt);
            if (cleanError) throw new Error(cleanError.message);
        } catch (e) {
            found[name] = `hata: ${(e as Error).message}`;
            console.error(name, e);
        }
    }));
    return json({ found });
});
