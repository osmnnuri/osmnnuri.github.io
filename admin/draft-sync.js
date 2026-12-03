// Yazı kaydı: sıralı kayıt kuyruğu, cihaz yedeği ve cihazlar arası çakışma koruması.
// Açık her yazı bir "doc" nesnesidir; formdan bağımsız olarak son halini (snap) taşır.
// Böylece kayıt sürerken başka yazıya geçilse bile yanıt yanlış yazıya uygulanmaz.
const PREFIX = "ony-yazi-yedek:";
const UNTITLED = "Başlıksız yazı";
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FIELDS = ["title", "slug", "kind", "tags", "excerpt", "cover_url", "body", "body_format", "file_url", "file_name"];

const same = (a, b) => FIELDS.every(k => JSON.stringify(a[k] ?? null) === JSON.stringify(b[k] ?? null));
const isEmpty = (s) => !s.title && !s.body.trim() && !s.excerpt && !s.file_url && !s.cover_url;

// ----- Cihaz yedeği -----
const backups = {
    get(id) { try { return JSON.parse(localStorage.getItem(PREFIX + id)); } catch { return null; } },
    set(doc) {
        try {
            localStorage.setItem(PREFIX + doc.id, JSON.stringify({ id: doc.id, base: doc.post?.updated_at || null, snap: doc.snap, at: new Date().toISOString() }));
        } catch (error) { console.warn("Cihaz yedeği yazılamadı:", error); }
    },
    remove(id) { try { localStorage.removeItem(PREFIX + id); } catch { /* depolama kapalı */ } },
    all() {
        try {
            return Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).map(k => backups.get(k.slice(PREFIX.length))).filter(b => b?.snap);
        } catch { return []; }
    },
};

// hooks: onState(doc, metin, hata mı), onSaved(doc), isCurrent(doc), onConflict(doc, uzaktaki) -> "local" | "remote"
function createDraftSync(sb, hooks) {
    const docs = new Set(); // sunucuya gönderilmeyi bekleyenler (ekrandan çıkılmış olabilir)

    function open(post, id) {
        const doc = { id: post?.id || id || crypto.randomUUID(), post, snap: null, rev: 0, savedRev: 0, chain: Promise.resolve(), timer: 0, sent: [], closed: false, removed: false };
        doc.token = doc.id.slice(0, 8);
        return doc;
    }

    const pending = (doc) => doc.rev !== doc.savedRev;
    const autosaves = (doc) => doc.post?.status !== "published";

    function change(doc, snap) {
        doc.snap = snap;
        doc.rev++;
        docs.add(doc);
        backups.set(doc);
        clearTimeout(doc.timer);
        if (doc.removed) return;
        if (autosaves(doc)) {
            hooks.onState(doc, "Yazılıyor...");
            doc.timer = setTimeout(() => save(doc), 2000);
        } else hooks.onState(doc, "Bu cihazda saklandı. Yayına almak için Ayrıntılar'dan Güncelle'ye bas.");
    }

    // status verilirse elle kayıttır (yayınla, güncelle, yayından kaldır); verilmezse taslak kaydıdır
    function save(doc, status) {
        clearTimeout(doc.timer);
        const run = () => write(doc, status).catch(error => failed(doc, error, status));
        doc.chain = doc.chain.then(run, run);
        return doc.chain;
    }

    function failed(doc, error, status) {
        console.warn("Yazı kaydedilemedi:", error);
        if (!status && !doc.closed) {
            hooks.onState(doc, "Bu cihazda saklandı. Bağlantı gelince yeniden denenecek.", true);
            clearTimeout(doc.timer);
            doc.timer = setTimeout(() => save(doc), 15000);
        } else if (status) hooks.onState(doc, "Kaydedilemedi, yazın bu cihazda duruyor.", true);
        return { error };
    }

    function rowOf(doc, status) {
        const row = { ...doc.snap, status };
        const auto = `taslak-${doc.token}`;
        if (!row.title) row.title = UNTITLED;
        if (!SLUG_RE.test(row.slug)) row.slug = doc.post?.slug || auto;
        if (status === "published" && !doc.post?.published_at) row.published_at = new Date().toISOString();
        return row;
    }

    const limit = (query) => query.abortSignal(AbortSignal.timeout(20000));
    const fetchPost = async (id) => {
        const { data, error } = await limit(sb.from("posts").select("*").eq("id", id)).maybeSingle();
        if (error) throw error;
        return data;
    };

    async function write(doc, status) {
        if (doc.removed) return { error: new Error("Bu yazı başka bir yerden silinmiş.") };
        if (doc.closed) return { skipped: true };
        if (!status && (!pending(doc) || !autosaves(doc) || isEmpty(doc.snap))) return { skipped: true };
        const rev = doc.rev;
        const row = rowOf(doc, status || "draft");
        hooks.onState(doc, "Kaydediliyor...");

        const send = async () => {
            const { data, error } = await limit(doc.post
                ? sb.from("posts").update(row).eq("id", doc.id).eq("updated_at", doc.post.updated_at).select()
                : sb.from("posts").insert({ ...row, id: doc.id }).select());
            return { data: data?.[0] || null, error }; // hiç satır dönmediyse yazı bu arada değişmiştir
        };
        const before = [...doc.sent]; // yanıtı gelmemiş önceki denemeler
        doc.sent.push(row);
        let { data, error } = await send();
        if (error?.code === "23505" && !/pkey/.test(error.message)) {
            // Adres başka yazıda kullanılıyor: taslakta sona ek konur, elle kayıtta kullanıcı seçer
            if (status === "published") throw new Error("Bu adres (slug) başka bir yazıda kullanılıyor.");
            row.slug = `${row.slug.slice(0, 70).replace(/-+$/, "")}-${doc.token}`;
            ({ data, error } = await send());
        }
        if (error && !(error.code === "23505" && /pkey/.test(error.message))) throw error;

        if (!data) {
            // Satır değişmiş, silinmiş ya da önceki kaydımız ulaşmış ama yanıtı gelmemiş
            const remote = await fetchPost(doc.id);
            if (!remote) {
                if (!doc.post) throw new Error("Kayıt doğrulanamadı.");
                doc.closed = doc.removed = true;
                hooks.onState(doc, "Bu yazı silinmiş. Metnin bu cihazda duruyor, yazı listesinden geri alabilirsin.", true);
                return { error: new Error("Bu yazı başka bir yerden silinmiş.") };
            }
            if (before.some(r => same(remote, r))) {
                doc.post = remote;
                return write(doc, status);
            }
            if (!hooks.isCurrent(doc)) { doc.closed = true; return { skipped: true }; } // yedek duruyor; yazı açılınca sorulur
            hooks.onState(doc, "Yazı diğer cihazda değişmiş.", true);
            const choice = await hooks.onConflict(doc, remote);
            if (doc.closed || choice !== "local") return { skipped: true };
            doc.post = remote; // durum ve yayın tarihi diğer cihazdakine göre kalır
            return write(doc, status);
        }

        if (doc.closed) return { data };
        doc.post = data;
        doc.sent = [];
        doc.savedRev = rev;
        if (pending(doc)) {
            backups.set(doc); // kayıt sürerken yazılanlar sıradaki kayda kalır
            if (autosaves(doc)) doc.timer = setTimeout(() => save(doc), 2000);
        } else {
            docs.delete(doc);
            backups.remove(doc.id);
        }
        hooks.onState(doc, pending(doc) ? "Yazılıyor..." : "Kaydedildi");
        hooks.onSaved(doc);
        return { data };
    }

    // Kayıt tamamlanmadan bırakılan yazı arka planda denenmeye devam eder
    function leave(doc) {
        clearTimeout(doc.timer);
        if (pending(doc) && isEmpty(doc.snap) && !doc.post) return discard(doc);
        if (pending(doc) && autosaves(doc)) return save(doc);
        docs.delete(doc);
        return doc.chain;
    }

    function discard(doc) {
        doc.closed = true;
        clearTimeout(doc.timer);
        docs.delete(doc);
        backups.remove(doc.id);
    }

    // Aynı yazı yeniden açılırken arka plandaki eski kopya biter ve kapanır
    async function settle(id) {
        for (const doc of [...docs]) {
            if (id && doc.id !== id) continue;
            await Promise.race([doc.chain, new Promise(r => setTimeout(r, 4000))]);
            if (id) { doc.closed = true; clearTimeout(doc.timer); docs.delete(doc); }
        }
    }

    const flush = () => { for (const doc of docs) if (pending(doc) && autosaves(doc) && !doc.closed) save(doc); };
    document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
    window.addEventListener("online", flush);

    return { open, change, save, leave, discard, settle, fetchPost, pending, autosaves };
}

export { createDraftSync, backups, same, UNTITLED };
