import test from "node:test";
import assert from "node:assert/strict";
import { buildMessage, parseCoderspace, parseCtftime, parseDevpost } from "../supabase/functions/events-digest/lib.ts";

const devpost = (over) => ({
    id: 1, title: "AI Challenge", url: "https://ai.devpost.com/", invite_only: false,
    displayed_location: { location: "Online" }, submission_period_dates: "Nov 11, 2026 - Jan 11, 2027", ...over,
});

test("devpost: son başvuru dönem bitişidir", () => {
    const [e] = parseDevpost({ hackathons: [devpost()] });
    assert.equal(e.deadline, "2027-01-11");
    assert.equal(e.external_id, "1");
    assert.equal(e.location, "Online");
});

test("devpost: davetli ve yurt dışı yüz yüze elenir, Türkiye kalır", () => {
    const out = parseDevpost({ hackathons: [
        devpost({ id: 2, invite_only: true }),
        devpost({ id: 3, displayed_location: { location: "Boston, MA" } }),
        devpost({ id: 4, displayed_location: { location: "Istanbul, Turkey" } }),
    ] });
    assert.deepEqual(out.map((e) => e.external_id), ["4"]);
});

test("devpost: aynı ay içindeki dönem", () => {
    const [e] = parseDevpost({ hackathons: [devpost({ submission_period_dates: "Jan 05 - 20, 2027" })] });
    assert.equal(e.deadline, "2027-01-20");
});

test("ctftime: online kalır, yurt dışı yüz yüze elenir", () => {
    const base = { title: "CTF", ctftime_url: "https://ctftime.org/event/1/", start: "2026-12-25T08:00:00+00:00", finish: "2026-12-27T22:59:00+00:00" };
    const out = parseCtftime([
        { ...base, id: 1, onsite: false, location: "Spain" },
        { ...base, id: 2, onsite: true, location: "Bucharest, Romania" },
        { ...base, id: 3, onsite: true, location: "Ankara, Türkiye" },
    ]);
    assert.deepEqual(out.map((e) => e.external_id), ["1", "3"]);
    assert.equal(out[0].location, "Online");
    assert.equal(out[0].deadline, "2026-12-25");
});

const card = (slug, type, title, extra, button = "Detaylı bilgi") => `
<div class="group flex h-full flex-col gap-[16px]">
  <a href="/etkinlikler/${slug}/" class="x"><img alt="${title}"></a>
  <span class="inline-flex h-[24px] w-fit">${type}</span>
  <a href="/etkinlikler/${slug}/" class="line-clamp-2 font-heading">${title}</a>
  ${extra}
  <a href="/etkinlikler/${slug}/" class="c-btn">${button}</a>
</div>`;
const date = (label, value) => `<span class="a">${label}</span> <span class="b">${value}</span>`;
const now = new Date("2026-12-23T09:00:00Z");

test("coderspace: yılsız tarih gelecek yıla gider, kapalı olan elenir", () => {
    const html =
        card("career-2027", "Yetenek Programı", "AI &amp; Career", date("Son Başvuru", "4 Ocak") + date("Başlangıç", "27 Mart")) +
        card("eski", "Hackathon", "Eski", date("Son Başvuru", "20 Aralık"), "Başvurular Tamamlandı");
    const out = parseCoderspace(html, now);
    assert.equal(out.length, 1);
    assert.equal(out[0].title, "AI & Career");
    assert.equal(out[0].deadline, "2027-01-04");
    assert.equal(out[0].url, "https://coderspace.io/etkinlikler/career-2027/");
});

test("coderspace: JSON-LD'den şehir okunur, yurt dışı elenir", () => {
    const ld = (name, city, country) => `<script type="application/ld+json">${JSON.stringify({
        "@type": "Event", name, eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", address: { addressLocality: city, addressCountry: country } },
    })}</script>`;
    const html = ld("Yerel", "Ankara", "TR") + ld("Uzak", "Berlin", "DE") +
        card("yerel", "Hackathon", "Yerel", "") + card("uzak", "Hackathon", "Uzak", "");
    const out = parseCoderspace(html, now);
    assert.deepEqual(out.map((e) => e.location), ["Ankara"]);
});

test("mesaj: HTML kaçışlanır, kalan sayısı yazılır", () => {
    const msg = buildMessage([{ source: "devpost", external_id: "1", kind: "Hackathon", title: "A <b> & B", url: "https://x.io/?a=1&b=2", location: "Online", dates: "", deadline: "2027-01-11" }], 7);
    assert.match(msg, /A &lt;b&gt; &amp; B/);
    assert.match(msg, /a=1&amp;b=2/);
    assert.match(msg, /11 Ocak/);
    assert.match(msg, /7/);
});
