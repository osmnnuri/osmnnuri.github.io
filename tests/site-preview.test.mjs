import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { createSitePreview, previewPage } from "../admin/site-preview.js";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const ROOT = "https://ornek.test/";

test("önizlemenin dayandığı adlar sitede duruyor", () => {
    const index = read("javascript/index.js"), page = read("index.html");
    for (const name of ["loadProjects", "openProject", "closeModal"]) assert.match(index, new RegExp(`^(async )?function ${name}\\(`, "m"), name);
    assert.match(index, /window\.sbGet\("projects\?/);
    assert.match(read("javascript/telefon.js"), /data-k="\$\{esc\(p\.id\)\}"/);
    assert.match(page, /class="modal-content"/);
    assert.equal(page.split("<head>").length, 2);
    assert.ok(previewPage(page, ROOT).includes(`<head><base href="${ROOT}" target="_blank">`));
});

test("çerçeve: veri yalnız panelden gelir, site betiği bunu ezemez", async () => {
    const [, script] = previewPage("<head></head>", ROOT).match(/<script>([\s\S]*)<\/script>/);
    const calls = [], modal = { scrollTop: 0 }, root = { dataset: {} };
    let receive;
    class HTMLElement { focus() { calls.push("odak"); } }
    class Navigator { get serviceWorker() { return {}; } }
    const parent = {};
    const context = createContext({
        HTMLElement, Navigator, parent, scrollY: 0, matchMedia: () => ({ matches: false }), scrollTo() {},
        CSS: { escape: value => value },
        document: {
            documentElement: root,
            querySelector: selector => selector === ".modal-content" ? modal : { click: () => calls.push(selector) }
        },
        addEventListener: (type, listener) => { receive = listener; },
        closeModal() {}, openProject: id => calls.push("detay " + id)
    });
    context.window = context;
    context.loadProjects = async () => calls.push(await context.sbGet("projects?select=*"));
    runInContext(script, context);
    runInContext(read("javascript/supabase-config.js"), context); // sitenin kendi sbGet tanımı
    const send = (data, source = parent) => receive({ source, data });
    const plain = value => JSON.parse(JSON.stringify(value));

    await send({ rows: [{ id: "sahte" }], id: "sahte", theme: "dark" }, {});
    assert.deepEqual([calls.length, plain(root.dataset)], [0, {}], "panel dışından gelen ileti yok sayılır");
    await send({ rows: [{ id: "a" }], id: "a", detail: true, theme: "dark" });
    assert.deepEqual(plain(calls), [[{ id: "a" }], '[data-k="a"]', "detay a"]);
    assert.deepEqual(plain(root.dataset), { theme: "dark", ready: "" });
    assert.deepEqual(plain(await context.sbGet("posts?select=*")), []);

    new HTMLElement().focus();
    assert.ok(!calls.includes("odak"), "önizleme odağı formdan almaz");
    assert.ok(!("serviceWorker" in new Navigator()));
    assert.equal(context.matchMedia("(prefers-reduced-motion: reduce)").matches, true);
});

test("sayfa bir kez yüklenir, hep son hâl gönderilir, hata sonrası yeniden denenir", async t => {
    let ok = false, fetches = 0, onload;
    t.mock.method(globalThis, "fetch", async () => { fetches++; return { ok, status: 503, text: async () => "<head></head>" }; });
    const sent = [];
    const frame = { addEventListener: (type, listener) => { onload = listener; }, contentWindow: { postMessage: data => sent.push(data) } };
    const show = createSitePreview(frame, ROOT);
    await assert.rejects(show("ilk"), /503/);
    ok = true;
    await Promise.all([show("a"), show("b")]);
    assert.deepEqual([fetches, sent], [2, []]);
    onload();
    await show("c");
    assert.deepEqual([fetches, sent], [2, ["b", "c"]]);
});

test("eski kart çizimi ve stilleri kalmadı", () => {
    assert.ok(!/project-grid|project-card|p-cover|p-body|feature-media|CardHtml|modal-content/.test(read("admin/admin.js")), "admin.js");
    assert.ok(!/\.feature[ ,{-](?!list)|\.p-card|\.p-body/.test(read("style.css")), "style.css");
});
