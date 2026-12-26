import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../admin/view-core.js", import.meta.url), "utf8");
const { timeAgo, statusLine, filterLabel, newsRowHtml, eventRowHtml, statusQueue, projectRowHtml, postRowHtml } =
    await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);

const NOW = Date.parse("2026-12-26T12:00:00Z");
const ago = sn => new Date(NOW - sn * 1000).toISOString();
const HABER = {
    id: 1, title: "Örnek", url: "https://example.test", kind: "haber", status: "new",
    source_name: "Mobil Bülten", rank: 50, relevance: 60, matched: ["Flutter"],
    summary: "Özet", fetched_at: ago(7200), published_at: null
};
const ETKINLIK = {
    source: "Örnek", kind: "Yarışma", title: "Etkinlik", url: HABER.url,
    location: "Ankara", dates: "", deadline: null, first_seen_at: ago(60)
};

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

test("proje okları ve yayın durumu", () => {
    const project = { id: "a", title: "Örnek", published: false };
    const first = projectRowHtml(project, 0, 2, HABER.url);
    const last = projectRowHtml(project, 1, 2, HABER.url);
    assert.match(first, /data-move="-1" disabled/);
    assert.match(last, /data-move="1" disabled/);
    assert.match(first, /yayında değil/);
});

test("yazı bağlantısı yalnızca yayında ve düğme dışında", () => {
    for (const status of ["published", "draft"]) {
        const html = postRowHtml({ title: "Deneme", slug: "deneme", status, updated_at: ago(60) }, NOW);
        assert.equal(html.includes("Görüntüle"), status === "published");
        assert.match(html, /<button[^>]*data-edit/);
        assert.doesNotMatch(html, /<button[^>]*>(?:(?!<\/button>)[\s\S])*<(?:button|a)\b/);
        if (status === "published") assert.match(html, /<a [^>]*>Görüntüle<\/a>/);
    }
});

test("bir haftadan eski kayıt tarihle yazılır", () => {
    assert.equal(timeAgo(ago(2 * 86400), NOW), "2 gün önce");
    assert.equal(timeAgo(ago(30 * 86400), NOW), "26 Kasım 2026");
});
test("özeti ve ilgi alanı olmayan haberde boş paragraf kalmaz", () => {
    assert.doesNotMatch(newsRowHtml({ ...HABER, summary: null, matched: null }, NOW), /<p>/);
    assert.match(newsRowHtml(HABER, NOW), /Eşleşen ilgi alanı: Flutter/);
});
test("kaydedilmiş haber okunmuş gibi soluk görünmez", () => {
    assert.match(newsRowHtml({ ...HABER, status: "saved" }, NOW), /class="item is-saved"/);
});
test("etkinliğin kalan günü kapalı satırda okunur", () => {
    const row = e => eventRowHtml({ ...ETKINLIK, ...e }, "2026-12-26", NOW).split("item-body")[0];
    assert.match(row({ deadline: "2027-01-02" }), /Yarışma, Örnek, son başvuruya 7 gün, yeni/);
    assert.doesNotMatch(row({ deadline: null, first_seen_at: ago(3 * 86400) }), /başvuru|yeni/);
});
