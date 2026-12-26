// ONY Panel: tema, arayüz ayarları, telefondaki menü ve panelin açık olup olmadığı.
// <head> içinde yüklenir. Ad, hız, sesli okuma ve efektler merkezde de tutulur (sync.js → admin_prefs);
// tema, ses seçimi ve uyandırma kelimesi bu cihazda kalır. Tema anahtarı ana siteyle ortaktır (ony-tema).
(() => {
    const KEY = "hud.settings";
    const defaults = { name: "Nova", voice: "", rate: 1, speak: true, sounds: false, wake: false };
    const sharedKeys = ["name", "rate", "speak", "sounds"];
    const select = (source, keys) => Object.fromEntries(keys.map(key => [key, source[key]]));
    const shared = () => select(settings, sharedKeys);
    const settings = { ...defaults };

    // Yalnızca bilinen ve türü doğru alanlar; eski kayıtlardaki renk ve hareket ayarları böylece düşer
    function valid(source, keys = Object.keys(defaults)) {
        const patch = {};
        for (const key of keys) {
            if (typeof source?.[key] === typeof defaults[key]) patch[key] = source[key];
        }
        if ("name" in patch) patch.name = patch.name.trim().slice(0, 24) || settings.name;
        return patch;
    }

    function load() {
        try { return valid(JSON.parse(localStorage.getItem(KEY))); }
        catch { return {}; }
    }

    Object.assign(settings, load());
    let syncUi = () => {};

    function commit(patch) {
        Object.assign(settings, patch);
        try { localStorage.setItem(KEY, JSON.stringify(select(settings, Object.keys(defaults)))); }
        catch { /* Ayarlar bu oturumda geçerli. */ }
        syncUi();
        window.dispatchEvent(new CustomEvent("hud:change", { detail: patch }));
    }

    function set(values) {
        const patch = valid(values);
        commit(patch);
        if (sharedKeys.some(key => key in patch)) window.PREFS?.push("hud", shared());
    }

    window.PREFS?.register("hud", {
        get: shared,
        apply(remote) {
            const patch = valid(remote, sharedKeys);
            for (const key of Object.keys(patch)) if (patch[key] === settings[key]) delete patch[key];
            if (Object.keys(patch).length) commit(patch);
        }
    });

    const themes = { gunduz: "Gündüz", gece: "Gece", cihaz: "Cihaza uygun" };
    const device = window.matchMedia?.("(prefers-color-scheme: dark)");
    function readTheme() {
        try {
            const value = localStorage.getItem("ony-tema");
            if (value === "dark") return "gece";
            if (value === "light") return "gunduz";
        } catch { /* Cihaz tercihi geçerli. */ }
        return "cihaz";
    }

    let theme = readTheme();
    function applyTheme() {
        const dark = theme === "gece" || (theme === "cihaz" && device?.matches);
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        const meta = document.querySelector?.('meta[name="theme-color"]');
        if (meta) meta.content = dark ? "#101315" : "#ffffff";
        syncUi();
    }

    function setTheme(value) {
        if (!Object.hasOwn(themes, value)) return null;
        theme = value;
        try {
            if (theme === "cihaz") localStorage.removeItem("ony-tema");
            else localStorage.setItem("ony-tema", theme === "gece" ? "dark" : "light");
        } catch { /* Tema bu oturumda geçerli. */ }
        applyTheme();
        return themes[theme];
    }

    device?.addEventListener?.("change", () => {
        if (theme === "cihaz") applyTheme();
    });
    window.addEventListener?.("storage", event => {
        if (event.key === "ony-tema" || event.key === null) {
            theme = readTheme();
            applyTheme();
        }
    });
    applyTheme();

    const $ = selector => document.querySelector(selector);
    function openSettings() {
        syncUi();
        const dialog = $("#hudSettings");
        if (!dialog.open) dialog.showModal();
    }

    function askLabel(ad) {
        const vowel = ad.toLocaleLowerCase("tr").match(/[aeıioöuü]/g)?.at(-1);
        if (!vowel) return ad + " ile konuş";
        const suffix = /[aıou]/.test(vowel) ? "a" : "e";
        const buffer = /[aeıioöuü]$/i.test(ad.toLocaleLowerCase("tr")) ? "y" : "";
        return ad + "'" + buffer + suffix + " sor";
    }

    const hud = window.HUD = {
        settings, set, setTheme, appVisible: false, openSettings,
        askLabel
    };

    document.addEventListener("DOMContentLoaded", () => {
        const app = $("#appView");
        const login = $("#loginView");
        function toggleApp() {
            $("#boot").hidden = !app.hidden || !login.hidden;
            if (hud.appVisible === !app.hidden) return;
            hud.appVisible = !app.hidden;
            window.dispatchEvent(new CustomEvent("hud:app", { detail: hud.appVisible }));
        }
        const observer = new MutationObserver(toggleApp);
        for (const view of [app, login]) observer.observe(view, { attributeFilter: ["hidden"] });
        toggleApp();

        const menu = $("#menuBtn");
        const foot = $("#sideFoot");
        const closeMenu = () => menu.setAttribute("aria-expanded", "false");
        menu.addEventListener("click", () => {
            menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
        });
        document.addEventListener("click", event => {
            if (!menu.contains(event.target) && (!foot.contains(event.target) || event.target.closest("a,button"))) closeMenu();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
                closeMenu();
                menu.focus();
            }
        });
        const viewport = window.visualViewport;
        function resize() {
            app.classList.toggle("keyboard", window.innerHeight - viewport.height > 120);
        }
        viewport?.addEventListener("resize", resize);
        window.addEventListener("resize", () => {
            if (viewport) resize();
        });

        const dialog = $("#hudSettings");
        const form = $("#hudSettingsForm");
        const fields = form.elements;
        function fillVoices() {
            const voices = window.speechSynthesis?.getVoices() || [];
            const turkish = voices.filter(voice => voice.lang.toLowerCase().startsWith("tr"));
            fields.voice.replaceChildren(new Option("Otomatik", ""));
            for (const voice of turkish.length ? turkish : voices) {
                fields.voice.add(new Option(voice.name, voice.name));
            }
            fields.voice.value = settings.voice;
            const notes = [];
            if (!window.speechSynthesis) notes.push("Bu tarayıcı sesli yanıtı desteklemiyor.");
            else if (voices.length && !turkish.length) notes.push("Bu cihazda Türkçe ses yüklü değil; yanıtlar aksanlı okunabilir.");
            if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) notes.push("Bu tarayıcı sesle komutu desteklemiyor (Chrome ya da Edge gerekir); asistan yazıyla çalışır.");
            $("#hudVoiceNote").textContent = notes.join(" ");
        }
        window.speechSynthesis?.addEventListener("voiceschanged", fillVoices);
        fillVoices();
        syncUi = () => {
            fields.theme.value = theme;
            for (const key of Object.keys(defaults)) {
                const field = fields[key];
                if (field.type === "checkbox") field.checked = settings[key];
                else if (field !== document.activeElement) field.value = settings[key];
            }
            document.querySelectorAll("[data-ai-ask]").forEach(el => { el.textContent = askLabel(settings.name); });
            document.querySelectorAll("[data-ai-name]").forEach(el => { el.textContent = settings.name; });
        };
        form.addEventListener("change", ({ target }) => {
            const { name, value, type, checked } = target;
            if (name === "theme") setTheme(value);
            else set({ [name]: type === "checkbox" ? checked : type === "range" ? Number(value) : value });
            target.value = type === "text" ? settings.name : value;
        });
        $("#hudSettingsBtn").addEventListener("click", openSettings);
        dialog.addEventListener("click", event => {
            const box = dialog.getBoundingClientRect(); // iç boşluğa basmak pencereyi kapatmasın
            const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
            if (event.target === dialog && !inside) dialog.close();
        });
        syncUi();
    });
})();
