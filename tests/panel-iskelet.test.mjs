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
    assert.ok(!("presets" in window.HUD) && !("setColor" in window.HUD));
    for (const [name, label] of Object.entries({
        Nova: "Nova'ya sor", Atlas: "Atlas'a sor", Zeynep: "Zeynep'e sor",
        Ömer: "Ömer'e sor", Deniz: "Deniz'e sor", Ali: "Ali'ye sor", R2D2: "R2D2 ile konuş"
    })) assert.equal(window.HUD.askLabel(name), label);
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

test("Nova komutları ve tema bağlamı", () => {
    const source = read("assistant.js");
    const edge = read("../supabase/functions/assistant/index.ts");
    const types = edge.match(/const ACTION_TYPES = [^;]+/)[0];
    assert.match(types, /set_theme/);
    assert.doesNotMatch(types, /set_color/);
    assert.doesNotMatch(source, /SPACE|aiHex|requestAnimationFrame|S\.motion|set_color|Kokpit|Altıgen|Genel görünüm/);
    assert.doesNotMatch(html, /Paket 4|\bhex\b|class="[^"]*\bcon-/);
    const themeOf = runInNewContext(source.match(/const themeOf = (\(f\) => \{[\s\S]*?\r?\n    \})/)[1]);
    for (const [value, inputs] of Object.entries({
        gece: ["gece temasina gec", "karanlik mod", "koyu gorunum", "geceye gec", "karanliga gec"],
        gunduz: ["gunduz moduna gec", "acik tema", "aydinlik gorunum", "gunduze gec", "aydinliga gec"],
        cihaz: ["temayi cihaza uydur", "otomatik tema", "sistem modu"],
        "": ["iyi geceler", "gece yarisi haberleri", "sessiz mod", "acik kaynak ara"]
    })) {
        for (const input of inputs) assert.equal(themeOf(input), value, input);
    }
});

test("Nova açık düzenleyiciyi sormadan sıfırlamaz", () => {
    const source = read("assistant.js");
    const body = source.match(/function leaveEditor\(view\) \{[\s\S]*?\r?\n    \}/)?.[0];
    assert.ok(body, "leaveEditor yok");
    const run = (open, accepts) => {
        let asked = 0;
        const pane = { hidden: !open };
        const back = { closest: () => pane, click() { asked++; if (accepts) pane.hidden = true; } };
        return [runInNewContext(`(${body})`, { $: () => back })("projeler"), asked];
    };
    assert.deepEqual(run(false, false), [true, 0]);
    assert.deepEqual(run(true, false), [false, 1]);
    assert.deepEqual(run(true, true), [true, 1]);
    for (const [action, view] of [["new_post", "blog"], ["new_project", "projeler"]]) {
        assert.match(source, new RegExp(`async ${action}\\([a-z]*\\) \\{\\s+if \\(!await goTo\\("${view}"\\) \\|\\| !leaveEditor\\("${view}"\\)\\) return stayed;`));
    }
});

test("Nova selam verir, temas sözcüğünü tema sanmaz", () => {
    const source = read("assistant.js");
    assert.match(source, /"Merhaba\. Dinliyorum\."/);
    const asks = new RegExp(source.match(/\[f => \/(.+?)\/\.test\(f\), \(\) => themeQuestion\]/)[1]);
    for (const text of ["temayi degistir", "tema"]) assert.ok(asks.test(text), text);
    for (const text of ["temas kur", "bu haberin temasi ne"]) assert.ok(!asks.test(text), text);
});
