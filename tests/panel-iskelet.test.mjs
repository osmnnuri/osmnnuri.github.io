import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";

const path = file => new URL("../admin/" + file, import.meta.url);
const read = file => readFileSync(path(file), "utf8");
const html = read("index.html");

test("kimlikler tekil ve JS'nin aradığı her kimlik sayfada", () => {
    const ids = [...html.matchAll(/\bid="([\w-]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length);
    const required = ["pushEnable", "pushDisable", "pushTest"];
    for (const file of ["admin.js", "hud.js", "assistant.js", "writer.js"]) {
        for (const match of read(file).matchAll(/(?:\$|show)\(\s*["'`]#([\w-]+)/g)) {
            required.push(match[1]);
        }
    }
    for (const id of required) assert.ok(ids.includes(id), id);
});

test("Eski dosyalar ve stiller kaldırıldı, CSS değişkenleri tanımlı", () => {
    for (const file of ["space.js", "space.css", "hud.css"]) assert.ok(!existsSync(path(file)));
    assert.doesNotMatch(html, /space\.|hud\.css|Chakra|Exo|JetBrains|Sektör|S·0/);
    const css = read("admin.css") + read("writer.css");
    assert.doesNotMatch(css, /infinite|uppercase|text-shadow/);
    for (const [, key] of css.matchAll(/var\((--[\w-]+)/g)) assert.ok(css.includes(key + ":"), key);
});

test("menünün sınıfı, admin.js'nin çizdiği satırlarda kullanılmıyor", () => {
    const [, layout] = html.match(/<aside class="([\w-]+)"/);
    assert.doesNotMatch(read("admin.js"), new RegExp(`class="(?:[^"]* )?${layout}[ "]`));
});

test("Eski HUD kaydı, merkez ve cihaz teması", () => {
    const old = { h: 25, l: 0.7, c: 0.21, name: "Atlas", rate: 1.2, sfx: true, motion: true };
    const data = new Map([["hud.settings", JSON.stringify(old)]]);
    const localStorage = {
        getItem: key => data.get(key),
        setItem: (key, value) => data.set(key, value),
        removeItem: key => data.delete(key)
    };
    const document = { documentElement: { dataset: {} }, addEventListener() {} };
    let changes = 0;
    const window = { dispatchEvent() { changes++; }, PREFS: { register(key, api) { this.api = api; }, push() {} } };
    runInNewContext(read("hud.js"), { window, document, localStorage, CustomEvent: class {} });
    const { settings, set, setTheme } = window.HUD;
    const expected = { name: "Atlas", voice: "", rate: 1.2, speak: true, sounds: false, wake: false };
    assert.deepEqual({ ...settings }, expected);
    window.PREFS.api.apply({ ...old, sounds: "true" });
    set({ motion: true, h: 25, rate: "1" });
    assert.deepEqual(JSON.parse(data.get("hud.settings")), expected);
    assert.deepEqual(Object.keys(window.PREFS.api.get()), ["name", "rate", "speak", "sounds"]);
    set({ name: "   " });
    assert.equal(settings.name, "Atlas", "boş ad eskisini silmez");
    changes = 0;
    window.PREFS.api.apply({ name: "Atlas", rate: 1.2 });
    assert.equal(changes, 0, "merkezden aynı değer gelince olay çıkmaz");
    window.PREFS.api.apply({ name: "Ada" });
    assert.deepEqual([changes, settings.name], [1, "Ada"]);
    assert.equal(setTheme("gece"), "Gece");
    assert.equal(data.get("ony-tema"), "dark");
    const before = [...data];
    assert.equal(setTheme("mor"), null);
    assert.deepEqual([...data], before);
    assert.equal(document.documentElement.dataset.theme, "dark");
    assert.equal(setTheme("cihaz"), "Cihaza uygun");
    assert.ok(!data.has("ony-tema"));
});

test("Panel listeleri ve haber süzgeci", () => {
    assert.doesNotMatch(html, /<table\b/i);
    assert.doesNotMatch(read("admin.js"), /tr\[data-id\]|function\s+(timeAgo|esc)\b/);
    assert.doesNotMatch(read("admin.css"), /Paket 3/);
    const filter = html.match(/<details id="newsFilter">([\s\S]*?)<\/details>/);
    assert.ok(filter);
    for (const id of ["interestChips", "newsSort", "newsRelevant"]) {
        assert.ok(filter[1].includes(`id="${id}"`), id);
    }
});

test("rapor kapanınca değil, açılınca okundu sayılır", () => {
    const source = read("admin.js").match(/\$\("#reportDetails"\)\.addEventListener\("toggle", ([\s\S]*?\n})\);/)[1];
    const written = new Map(), pushed = [], elements = { "#reportSelect": { value: "2" }, "#reportNew": { hidden: false } };
    const onToggle = runInNewContext(`(${source})`, {
        $: key => elements[key], reports: [{ id: 2 }],
        readReports: () => [...written.keys()].map(key => Number(key.slice(12))),
        localStorage: { setItem: (key, value) => written.set(key, value) },
        window: { PREFS: { push: (key, ids) => pushed.push([key, ...ids]) } }
    });
    onToggle({ target: { open: false } });
    assert.deepEqual([written.size, elements["#reportNew"].hidden], [0, false]);
    onToggle({ target: { open: true } });
    onToggle({ target: { open: true } });
    assert.deepEqual([...written.keys()], ["report-read-2"]);
    assert.deepEqual(pushed, [["reportsRead", 2]]);
    assert.equal(elements["#reportNew"].hidden, true);
});
