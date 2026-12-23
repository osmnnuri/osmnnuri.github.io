// Etkinlik kaynaklarını ayrıştırma ve Telegram mesajını kurma. Saf fonksiyonlar: tests/events.test.mjs.

export type Event = {
    source: "devpost" | "ctftime" | "coderspace";
    external_id: string;
    kind: string;
    title: string;
    url: string;
    location: string;
    dates: string; // gösterilecek dönem, yoksa ""
    deadline: string | null; // YYYY-MM-DD: son başvuru (CTF için başlangıç)
};

export const MAX_PER_MESSAGE = 15;

const IN_TURKEY = /turkey|türkiye|turkiye|istanbul|i̇stanbul|ankara|izmir|i̇zmir/i;
const EN_MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const TR_MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const trDate = (isoDate: string) => {
    const [, m, d] = isoDate.split("-").map(Number);
    return `${d} ${TR_MONTHS[m - 1]}`;
};

function decode(s: string): string {
    return s
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();
}

// "Nov 11, 2026 - Jan 11, 2027", "Jan 05 - 20, 2027", "Dec 01 - Jan 25, 2027" → bitiş günü
function devpostEnd(period: string): string | null {
    const end = period.split(" - ").pop() ?? "";
    const m = end.match(/^(?:([A-Za-z]{3})[a-z]* )?(\d{1,2}), (\d{4})$/);
    if (!m) return null;
    const month = EN_MONTHS.indexOf((m[1] ?? period.slice(0, 3)).toLowerCase());
    return month < 0 ? null : iso(Number(m[3]), month, Number(m[2]));
}

export function parseDevpost(json: unknown): Event[] {
    const list = (json as { hackathons?: Record<string, any>[] })?.hackathons;
    if (!Array.isArray(list)) throw new Error("Devpost yanıtında liste yok");
    const out: Event[] = [];
    for (const h of list) {
        const place = String(h.displayed_location?.location ?? "");
        if (h.invite_only || !(place === "Online" || IN_TURKEY.test(place))) continue;
        out.push({
            source: "devpost",
            external_id: String(h.id),
            kind: "Hackathon",
            title: String(h.title).trim(),
            url: String(h.url),
            location: place,
            dates: "",
            deadline: devpostEnd(String(h.submission_period_dates ?? "")),
        });
    }
    return out;
}

export function parseCtftime(json: unknown): Event[] {
    if (!Array.isArray(json)) throw new Error("CTFtime yanıtında liste yok");
    const out: Event[] = [];
    for (const e of json as Record<string, any>[]) {
        if (e.onsite && !IN_TURKEY.test(String(e.location ?? ""))) continue;
        const start = String(e.start).slice(0, 10);
        const finish = String(e.finish).slice(0, 10);
        out.push({
            source: "ctftime",
            external_id: String(e.id),
            kind: "CTF",
            title: String(e.title).trim(),
            url: String(e.ctftime_url),
            location: e.onsite ? String(e.location) : "Online",
            dates: start === finish ? trDate(start) : `${trDate(start)} - ${trDate(finish)}`,
            deadline: start,
        });
    }
    return out;
}

// Coderspace tarihleri yılsız yazıyor: bugünden bir haftadan daha geride kalan tarih gelecek yıla aittir.
function upcoming(day: number, month: number, now: Date): string {
    let year = now.getUTCFullYear();
    if (Date.UTC(year, month, day) < now.getTime() - 7 * 86400000) year++;
    return iso(year, month, day);
}

// Sayfadaki schema.org Event kayıtlarından ada göre yer bilgisi
function places(html: string): Map<string, { place: string; inTurkey: boolean }> {
    const map = new Map<string, { place: string; inTurkey: boolean }>();
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try {
            const ld = JSON.parse(m[1]);
            if (ld["@type"] !== "Event") continue;
            const address = ld.location?.address ?? {};
            const where = [address.addressLocality, address.addressRegion, ld.location?.name].find((v) => typeof v === "string" && v);
            const online = String(ld.eventAttendanceMode ?? "").includes("Online");
            const country = String(typeof address.addressCountry === "object" ? address.addressCountry?.name ?? "" : address.addressCountry ?? "");
            map.set(decode(String(ld.name)), {
                place: online ? "Online" : String(where ?? "Türkiye"),
                inTurkey: online || !country || /^tr$/i.test(country) || IN_TURKEY.test(country),
            });
        } catch { /* bozuk kayıt: kartın kendisi yeter */ }
    }
    return map;
}

export function parseCoderspace(html: string, now: Date): Event[] {
    const cards = html.split(/(?=<div class="group flex h-full flex-col)/).slice(1);
    if (!cards.length) throw new Error("Coderspace sayfasında kart bulunamadı (sayfa düzeni değişmiş olabilir)");
    const where = places(html);
    const out: Event[] = [];
    for (const card of cards) {
        const slug = card.match(/href="\/etkinlikler\/([^"/]+)\/"/)?.[1];
        const title = card.match(/class="line-clamp-2[^"]*">([^<]+)<\/a>/)?.[1];
        if (!slug || !title || card.includes("Başvurular Tamamlandı")) continue; // Coderspace Pro kartları /pro/ altında
        const name = decode(title);
        const info = where.get(name);
        if (info && !info.inTurkey) continue;
        const text = card.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        const read = (label: string) => {
            const m = text.match(new RegExp(`${label} (\\d{1,2}) (${TR_MONTHS.join("|")})`));
            return m ? { day: Number(m[1]), month: TR_MONTHS.indexOf(m[2]) } : null;
        };
        const due = read("Son Başvuru");
        const start = read("Başlangıç");
        out.push({
            source: "coderspace",
            external_id: slug,
            kind: decode(card.match(/<span class="inline-flex[^"]*">([^<]+)<\/span>/)?.[1] ?? "Etkinlik"),
            title: name,
            url: `https://coderspace.io/etkinlikler/${slug}/`,
            location: info?.place ?? "",
            dates: start ? `${start.day} ${TR_MONTHS[start.month]}` : "",
            deadline: due ? upcoming(due.day, due.month, now) : null,
        });
    }
    return out;
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildMessage(events: Event[], remaining: number): string {
    const blocks = events.map((e) => {
        const due = e.deadline && e.source !== "ctftime" ? `son başvuru ${trDate(e.deadline)}` : "";
        const details = [e.location, e.dates, due].filter(Boolean).join(" · ");
        return `<b>${escape(e.kind)}</b> · <a href="${escape(e.url)}">${escape(e.title.slice(0, 120))}</a>\n${escape(details)}`;
    });
    const more = remaining > 0 ? `\n\nSırada ${remaining} etkinlik daha var, sonraki günlerde gelecek.` : "";
    return `🏆 ${events.length} yeni etkinlik\n\n${blocks.join("\n\n")}${more}`;
}
