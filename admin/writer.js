// Blog yazma ekranı: tam ekran yazı alanı, araç çubuğu, klavye kolaylıkları.
// Formdaki alanlar (postForm) asıl kaynaktır; yazma ekranı başlığı ve metni oraya aynalar.
import { toggleWrap, toggleLinePrefix, continueList, countWords, replaceAll, suggest } from "./writer-core.js?v=1";

const $ = (sel, root = document) => root.querySelector(sel);
const isDesktop = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
const isPhone = () => matchMedia("(max-width: 760px)").matches;
const stateOf = (ta) => ({ value: ta.value, start: ta.selectionStart, end: ta.selectionEnd });

// Yalnızca değişen parçayı yazar; böylece geri al / yinele tarayıcının kendi geçmişiyle çalışır
function apply(ta, next) {
    const old = ta.value;
    let a = 0;
    while (a < old.length && a < next.value.length && old[a] === next.value[a]) a++;
    let b = 0;
    while (b < old.length - a && b < next.value.length - a && old[old.length - 1 - b] === next.value[next.value.length - 1 - b]) b++;
    const text = next.value.slice(a, next.value.length - b);
    ta.focus({ preventScroll: true });
    if (old !== next.value) {
        ta.setSelectionRange(a, old.length - b);
        const ok = text ? document.execCommand("insertText", false, text) : document.execCommand("delete");
        if (!ok || ta.value !== next.value) {
            ta.value = next.value;
            ta.dispatchEvent(new Event("input", { bubbles: true }));
        }
    }
    ta.setSelectionRange(next.start, next.end);
}

function insertLink(ta) {
    const { value, start, end } = stateOf(ta);
    const label = value.slice(start, end) || "bağlantı metni";
    const url = start + label.length + 3;
    const next = `${value.slice(0, start)}[${label}](https://)${value.slice(end)}`;
    // Metin seçiliyse adres, değilse bağlantı metni yazılmaya hazır gelir
    apply(ta, start === end ? { value: next, start: start + 1, end: start + 1 + label.length } : { value: next, start: url, end: url + 8 });
}

const TOOLS = {
    undo: () => document.execCommand("undo"),
    redo: () => document.execCommand("redo"),
    bold: (ta) => apply(ta, toggleWrap(stateOf(ta), "**")),
    italic: (ta) => apply(ta, toggleWrap(stateOf(ta), "_")),
    heading: (ta) => apply(ta, toggleLinePrefix(stateOf(ta), "## ")),
    list: (ta) => apply(ta, toggleLinePrefix(stateOf(ta), "- ")),
    quote: (ta) => apply(ta, toggleLinePrefix(stateOf(ta), "> ")),
    link: insertLink,
};

// Metin alanındaki bir konumun piksel karşılığı (aynı biçimde gizli bir kopya ile ölçülür)
function caretPos(ta, index) {
    const cs = getComputedStyle(ta);
    const box = document.createElement("div");
    for (const p of ["font", "letterSpacing", "lineHeight", "padding", "border", "boxSizing", "tabSize"]) box.style[p] = cs[p];
    Object.assign(box.style, { position: "absolute", visibility: "hidden", whiteSpace: "pre-wrap", overflowWrap: "break-word", width: `${ta.clientWidth + parseFloat(cs.borderLeftWidth) * 2}px` });
    const mark = document.createElement("span");
    mark.textContent = "​";
    box.append(ta.value.slice(0, index), mark);
    ta.parentElement.append(box);
    const pos = { top: mark.offsetTop, left: mark.offsetLeft };
    box.remove();
    return pos;
}

// ----- Kelime tamamlama (yalnızca bilgisayar) -----
function attachSuggest(ta, getIndex) {
    const tip = document.createElement("span");
    tip.className = "w-tip";
    tip.hidden = true;
    ta.parentElement.append(tip);
    let rest = "";
    const hide = () => { rest = ""; tip.hidden = true; };
    ta.addEventListener("input", (event) => {
        hide();
        if (!isDesktop() || event.inputType !== "insertText" || event.isComposing || ta.selectionStart !== ta.selectionEnd) return;
        const at = ta.selectionStart;
        if (/\p{L}/u.test(ta.value[at] || "")) return;
        const word = ta.value.slice(Math.max(0, at - 40), at).match(/\p{L}+$/u)?.[0] || "";
        rest = suggest(word, getIndex());
        if (!rest) return;
        const pos = caretPos(ta, at);
        tip.textContent = `${rest} ⇥`;
        tip.hidden = false;
        tip.style.top = `${ta.offsetTop + pos.top - ta.scrollTop}px`;
        tip.style.left = `${Math.min(ta.offsetLeft + pos.left, ta.offsetLeft + ta.clientWidth - tip.offsetWidth - 4)}px`;
    });
    for (const type of ["blur", "scroll", "click"]) ta.addEventListener(type, hide);
    return {
        // true dönerse tuş kullanıldı
        key(event) {
            if (!rest) return false;
            if (event.key === "Tab" && !event.shiftKey) {
                const { value, start } = stateOf(ta);
                const caret = start + rest.length;
                apply(ta, { value: value.slice(0, start) + rest + value.slice(start), start: caret, end: caret });
                hide();
                return true;
            }
            if (event.key === "Escape") { hide(); return true; }
            if (!["Shift", "Control", "Alt"].includes(event.key)) hide();
            return false;
        },
    };
}

// ----- Bul ve değiştir -----
function attachFind(ta) {
    const bar = document.createElement("div");
    bar.className = "w-find";
    bar.hidden = true;
    bar.innerHTML = `
        <input class="input" data-f="find" placeholder="Bul" aria-label="Bul">
        <input class="input" data-f="to" placeholder="Şununla değiştir" aria-label="Şununla değiştir">
        <button type="button" class="btn small" data-f="next">Sonraki</button>
        <button type="button" class="btn small" data-f="all">Tümünü değiştir</button>
        <button type="button" class="btn small" data-f="close" aria-label="Bul ve değiştiri kapat">✕</button>
        <span class="muted small" data-f="info" aria-live="polite"></span>`;
    ta.parentElement.before(bar);
    const el = (name) => $(`[data-f="${name}"]`, bar);
    const info = (text) => { el("info").textContent = text; };
    const close = () => { bar.hidden = true; ta.focus(); };
    const next = () => {
        const q = el("find").value;
        if (!q) return;
        let at = ta.value.indexOf(q, ta.selectionEnd);
        if (at === -1) at = ta.value.indexOf(q);
        if (at === -1) return info("Bulunamadı.");
        info("");
        ta.focus({ preventScroll: true });
        ta.setSelectionRange(at, at + q.length);
        ta.scrollTop = Math.max(0, caretPos(ta, at).top - ta.clientHeight / 3);
    };
    bar.addEventListener("click", (event) => {
        const action = event.target.closest("button")?.dataset.f;
        if (action === "next") next();
        if (action === "close") close();
        if (action === "all") {
            const { text, count } = replaceAll(ta.value, el("find").value, el("to").value);
            if (count) {
                const at = Math.min(ta.selectionStart, text.length);
                apply(ta, { value: text, start: at, end: at });
            }
            info(count ? `${count} yer değişti.` : "Bulunamadı.");
        }
    });
    // Bu kutular formun parçası değil: yazılanlar yazıyı değişmiş saymasın, Enter formu göndermesin
    bar.addEventListener("input", (event) => event.stopPropagation());
    bar.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && event.target.matches("input")) { event.preventDefault(); next(); }
        if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(); }
    });
    return () => {
        const selected = ta.value.slice(ta.selectionStart, ta.selectionEnd);
        bar.hidden = false;
        if (selected && !selected.includes("\n")) el("find").value = selected;
        info("");
        el("find").focus();
        el("find").select();
    };
}

// Bir metin alanına klavye kolaylıklarını ekler. Alan .w-field sarmalayıcısının içinde olmalıdır
export function attachEditing(ta, { isMarkdown, getIndex, onSave }) {
    const hint = attachSuggest(ta, getIndex);
    const openFind = attachFind(ta);
    let applying = false;
    const run = (fn) => { applying = true; try { fn(); } finally { applying = false; } };

    // Telefon klavyeleri Enter tuşunu keydown ile güvenilir bildirmez; beforeinput her yerde çalışır
    ta.addEventListener("beforeinput", (event) => {
        if (applying || event.isComposing || !isMarkdown() || !/^insert(LineBreak|Paragraph)$/.test(event.inputType)) return;
        const next = continueList(stateOf(ta));
        if (!next) return;
        event.preventDefault();
        run(() => apply(ta, next));
    });

    ta.addEventListener("keydown", (event) => {
        if (event.isComposing) return;
        if (hint.key(event)) { event.preventDefault(); event.stopPropagation(); return; }
        if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
        const key = event.key.toLowerCase();
        const tool = isMarkdown() && { b: "bold", i: "italic", k: "link" }[key];
        if (tool) run(() => TOOLS[tool](ta));
        else if (key === "s") onSave();
        else if (key === "h") openFind();
        else return;
        event.preventDefault();
    });
    return { openFind, run };
}

// ----- Tam ekran yazma ekranı -----
export function createWriter({ form, isMarkdown, getIndex, previewHtml, upload, onSave, onBack, onClose }) {
    const root = $("#writer");
    const title = $("#wTitle");
    const body = $("#wBody");
    const tools = $("#wTools");
    const editing = attachEditing(body, { isMarkdown, getIndex, onSave });

    const mirror = (from, to) => {
        if (to.value === from.value) return;
        to.value = from.value;
        to.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const count = () => {
        const n = countWords(isMarkdown() ? body.value : body.value.replace(/<[^>]+>/g, " "));
        $("#wCount").textContent = n ? `${n} kelime · ${Math.max(1, Math.round(n / 200))} dk okuma` : "0 kelime";
    };
    title.addEventListener("input", () => mirror(title, form.title));
    body.addEventListener("input", () => { mirror(body, form.body); count(); });
    title.addEventListener("keydown", (event) => {
        if (event.key === "Enter") { event.preventDefault(); body.focus(); }
    });

    // Klavye açılınca ekran yalnızca görünen alanı kaplar; araç çubuğu klavyenin üstünde kalır
    const vv = window.visualViewport;
    const fit = () => {
        if (root.hidden || !vv) return;
        root.style.top = `${vv.offsetTop}px`;
        root.style.height = `${vv.height}px`;
        root.classList.toggle("has-keyboard", window.innerHeight - vv.height > 120);
    };
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);

    function setTab(tab) {
        root.dataset.tab = tab;
        for (const b of root.querySelectorAll("[data-wtab]")) b.setAttribute("aria-pressed", String(b.dataset.wtab === tab));
        $("#wWrite").hidden = tab !== "write";
        tools.hidden = tab !== "write";
        $("#wPreview").hidden = tab !== "preview";
        if (tab === "preview") $("#wPreview").srcdoc = previewHtml();
    }

    // Formdaki değer dışarıdan değişirse (Nova, geri yükleme) ekrana yansır
    function sync() {
        if (root.hidden) return;
        if (title.value !== form.title.value) title.value = form.title.value;
        if (body.value !== form.body.value) body.value = form.body.value;
        tools.classList.toggle("is-html", !isMarkdown());
        count();
    }

    function open() {
        root.hidden = false;
        $("#appView").inert = true;
        sync();
        setTab("write");
        fit();
        if (isDesktop()) (title.value ? body : title).focus();
    }

    function close() {
        if (root.hidden) return;
        root.hidden = true;
        $("#appView").inert = false;
        onClose();
    }

    // Düğmeye basmak odağı (klavyeyi) ve seçimi bozmasın; dokunarak kaydırma etkilenmez
    tools.addEventListener("mousedown", (event) => event.preventDefault());
    tools.addEventListener("click", (event) => {
        const name = event.target.closest("[data-tool]")?.dataset.tool;
        if (!name) return;
        if (name === "find") return editing.openFind();
        body.focus({ preventScroll: true });
        editing.run(() => TOOLS[name](body));
    });
    $("#wImage").addEventListener("change", async (event) => {
        const file = event.target.files[0];
        event.target.value = "";
        if (!file) return;
        const src = await upload(file);
        if (!src) return;
        const { value, start, end } = stateOf(body);
        const text = `\n![görsel açıklaması](${src})\n`;
        apply(body, { value: value.slice(0, start) + text + value.slice(end), start: start + 3, end: start + 20 });
    });

    root.addEventListener("click", (event) => {
        const tab = event.target.closest("[data-wtab]")?.dataset.wtab;
        if (tab === "details") close();
        else if (tab) setTab(tab);
    });
    $("#wBack").addEventListener("click", () => onBack());
    root.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return;
        event.stopPropagation();
        if (!isPhone()) close();
    });

    return { open, close, sync, isOpen: () => !root.hidden };
}

export { isDesktop, isPhone };
