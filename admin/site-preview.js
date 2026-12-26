// Proje önizlemesi: sitenin kendi sayfası, veritabanı yerine düzenleyicideki hâliyle açılır.
// Ayrı bir önizleme çizimi olmadığından site değişince önizleme de kendiliğinden değişir.

// Çerçevenin içinde, sitenin betiklerinden önce çalışır; loadProjects, openProject ve closeModal javascript/index.js içindedir.
// Çerçeve yalıtılmıştır (sandbox): panelin oturumuna ulaşamaz.
function insideFrame() {
    let rows = [], shown = null;
    const find = selector => document.querySelector(selector);
    Object.defineProperty(window, "sbGet", { value: async path => path.startsWith("projects?") ? rows : [] });
    const media = window.matchMedia.bind(window);
    window.matchMedia = query => query.includes("reduced-motion") ? { matches: true } : media(query); // açılış ve dönüş oynamasın
    delete Navigator.prototype.serviceWorker;
    HTMLElement.prototype.focus = () => {}; // yazarken odak formda kalsın

    window.addEventListener("message", async ({ source, data }) => {
        if (source !== window.parent) return;
        const root = document.documentElement;
        const same = shown === data.id + data.detail;
        const top = same ? window.scrollY : 0, modalTop = same ? find(".modal-content").scrollTop : 0;
        rows = data.rows;
        shown = data.id + data.detail;
        root.dataset.theme = data.theme;
        await loadProjects();
        closeModal();
        find(`[data-k="${CSS.escape(data.id)}"]`).click();
        if (data.detail) openProject(data.id);
        window.scrollTo({ top, behavior: "instant" });
        find(".modal-content").scrollTop = modalTop;
        root.dataset.ready = "";
    });
}

export function previewPage(html, root) {
    return html.replace("<head>", () => `<head><base href="${root}" target="_blank">
        <style>:root:not([data-ready]) body{visibility:hidden}.navbar{display:none}*,*::before,*::after{transition:none!important;animation:none!important}</style>
        <script>(${insideFrame})()</script>`);
}

// Sayfa bir kez yüklenir; sonraki değişikliklerde yalnızca projeler gönderilir
export function createSitePreview(frame, root) {
    let state = null, loaded = false;
    const send = () => { if (loaded && state) frame.contentWindow.postMessage(state, "*"); };
    const load = async () => {
        const response = await fetch(new URL("index.html", root));
        if (!response.ok) throw new Error(`Site sayfası açılamadı (${response.status})`);
        frame.addEventListener("load", () => { loaded = true; send(); });
        frame.srcdoc = previewPage(await response.text(), root);
    };
    let loading = null;
    return async next => {
        state = next;
        loading ??= load();
        try { await loading; } catch (error) { loading = null; throw error; }
        send();
    };
}
