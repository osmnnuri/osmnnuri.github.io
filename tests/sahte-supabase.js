// Panelin girişsiz denenmesi için sahte Supabase istemcisi (tests/panel-sunucu.mjs verir). Bütün kayıtlar uydurmadır.
// Adres seçenekleri: ?giris giriş ekranı, ?bos boş tablolar, ?eski eski tercihleri olan hesap
const options = new URLSearchParams(location.search);
const now = Date.now();
const iso = hours => new Date(now + hours * 3600000).toISOString();
const day = offset => new Date(iso(offset * 24)).toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
const kinds = ["haber", "ilan", "firsat"];
const hud = { h: 25, l: 0.7, c: 0.21, name: "Atlas", rate: 1.2, speak: true, sfx: true, motion: true };

function examples() {
    const interests = ["Flutter", "Kotlin", "Siber güvenlik", "Öğrenci fırsatları"].map((name, i) => ({
        id: i + 1, name, enabled: i !== 3, weight: 8 - i, keywords: [name.toLocaleLowerCase("tr")]
    }));
    const news_sources = ["Mobil Bülten", "İş Panosu", "Fırsat Listesi", "Android Notları", "Geliştirici Günlüğü"].map((name, i) => ({
        id: i + 1, name, url: `https://example.test/kaynak/${i}`, kind: kinds[i % 3], lang: "tr", weight: 0,
        enabled: true, last_status: i === 4 ? "hata: bağlantı" : "ok", last_count: 9, last_fetched_at: iso(-0.2)
    }));
    const samples = [
        [1, "haber", "Flutter'da uzun listeleri akıcı tutmanın üç yolu", "Görselleri önceden boyutlandırmak, satırları sabit yükseklikte tutmak ve ağır işi arka plana almak karşılaştırılıyor.", "Flutter"],
        [2, "ilan", "Uzaktan, yarı zamanlı Kotlin geliştirici aranıyor", "Jetpack Compose ile en az bir yayınlanmış uygulama isteniyor. Haftada 20 saat, esnek çalışma.", "Kotlin"],
        [3, "firsat", "Öğrencilere bulut kredisi başvuruları açıldı", "Öğrenci belgesiyle başvuruluyor. Kredi bir yıl geçerli ve kart bilgisi istenmiyor.", "Öğrenci fırsatları"],
        [4, "haber", "Kenardan kenara ekran: eski uygulamalarda ne değişmeli?", "Durum çubuğu ve gezinme çubuğu altına taşan içerik için adım adım geçiş anlatılıyor.", "Kotlin"],
        [5, "haber", "Compose'da gereksiz yeniden çizimi bulmak", "Hangi bileşenin neden yeniden çizildiğini gösteren araçlar ve okunması gereken üç değer.", "Kotlin"],
        [2, "ilan", "Flutter geliştirici, hibrit, Ankara", "İki yıla kadar deneyim. Mağazada yayında olan uygulama tercih sebebi.", "Flutter"],
        [5, "haber", "Veritabanı yetki kuralları nasıl sınanır?", "Her rol için bir okuma ve bir yazma denemesiyle başlayan kısa bir kontrol listesi.", "Siber güvenlik"],
        [3, "firsat", "Açık kaynak katkıcılarına küçük hibe programı", "Son altı ayda kabul edilmiş katkısı olanlar başvurabiliyor.", "Öğrenci fırsatları"],
    ];
    const news_items = Array.from({ length: 45 }, (_, i) => {
        const [source_id, kind, title, summary, interest] = samples[i % samples.length];
        const row = {
            id: i + 1, source_id, source_name: news_sources[source_id - 1].name, kind, title, summary,
            url: `https://example.test/haber/${i}`, status: i === 3 ? "saved" : i === 4 ? "read" : "new",
            relevance: 80, rank: 86 - i * 1.7, matched: [interest], published_at: iso(-2 - i * 3), fetched_at: iso(-1 - i * 3)
        };
        // Dışarıdan gelen zararlı metin düz yazı olarak görünmeli
        if (i === 9) Object.assign(row, { title: "<img src=x onerror=alert(1)>", url: "javascript:alert(1)", summary: null, matched: [] });
        return row;
    });
    const events = [
        [day(7), "coderspace", "Yarışma", "Çevrimiçi siber güvenlik yarışması", "Çevrimiçi"],
        [null, "devpost", "Hackathon", "Kış hackathonu: eğitim teknolojileri", "Çevrimiçi"],
        [day(4), "ctftime", "CTF", "Yılbaşı CTF", "Çevrimiçi, takım hâlinde"],
    ].map(([deadline, source, kind, title, location], i) => ({
        id: i + 1, deadline, source, kind, title, location, url: `https://example.test/etkinlik/${i}`,
        dates: "", first_seen_at: iso(-2)
    }));
    const summary = "Mobil tarafta iki konu öne çıkıyor: uzun listelerde akıcılık ve Android'de kenardan kenara ekran geçişi. İlanlar içinde ilgi alanlarınla en çok örtüşen, uzaktan çalışılan Kotlin pozisyonu. ";
    const news_reports = [0, 1].map(i => ({
        id: 2 - i, report_date: day(-i), title: "Akıcı listeler ve kenardan kenara ekran", item_ids: [1, 2, 3],
        summary: summary.repeat(4).slice(0, 600), body_md: "## Mobil\n\nUzun listelerde üç yöntem karşılaştırılıyor.\n\n## İlanlar\n\nUzaktan bir Kotlin ilanı var."
    }));
    const projects = [
        ["Finans Defteri", "app", "Mobil Uygulama", "finansDefteri/04-ana-ekran"],
        ["DersAsistanım", "app", "Mobil Uygulama, PWA", "dersAsistanim/01-ana-sayfa"],
        ["Aether World", "game", "Mobil Oyun", "aetherWorld/02-ana-menu"],
        ["DevTrack", "app", "Mobil Uygulama", "devTrack/devTrack_mainScreen"],
        ["Yaşarlar 24", "web", "Web", "yasarlar24/yasarlar24anasayfa"],
        ["TrendManga", "app", "Mobil Uygulama", "mangaApp/mangaapp1"],
        ["Kart Savaşları", "game", "Mobil Oyun", "cardwars/cardwars_menu"],
        ["NoteHub", "app", "Mobil Uygulama", "noteHub/notehubmain"],
        ["BlackJack", "game", "Mobil Oyun", ""],
    ].map(([title, category, type_label, cover], i) => ({
        id: `proje-${i}`, title, category, type_label, sort_order: (i + 1) * 10, created_at: iso(-i),
        year: day(0).slice(0, 4), featured: i < 5, published: i !== 8, summary: "Örnek proje açıklaması.",
        highlights: [], tags: ["Örnek"], cover_kind: "phone", content_html: "<p>Örnek içerik.</p>",
        cover_images: cover ? [{ src: `görseller/${cover}.webp`, alt: "" }] : []
    }));
    const posts = [
        ["Flutter'da çevrimdışı kayıt nasıl kurulur?", "yazi", "draft"], ["Gün sonu notu", "not", "draft"],
        ["Yetki kurallarından öğrendiklerim", "rapor", "published"], ["İlk uygulamamı yayınlarken", "yazi", "published"],
    ].map(([title, kind, status], i) => ({
        id: crypto.randomUUID(), slug: `yazi-${i}`, title, kind, status, published_at: status === "published" ? iso(-24 * i) : null,
        updated_at: iso(-3 * i - 1), created_at: iso(-24 * i), body: "Örnek yazı.", body_format: "markdown",
        tags: [], excerpt: null, cover_url: null, file_url: null, file_name: null, file_type: null, file_size: null
    }));
    const push_subscriptions = ["Telefon", "Bilgisayar"].map((device, i) => ({
        id: i + 1, device, endpoint: `https://example.test/cihaz/${i}`, created_at: iso(-24),
        last_success_at: iso(-2), failure_count: 0
    }));
    const notification_log = ["instant", "digest", "test"].map((kind, i) => ({
        id: i + 1, kind, created_at: iso(-i), title: "Örnek bildirim", body: "Deneme", sent: 2, failed: 0
    }));
    const notification_settings = [{
        id: 1, enabled: true, instant_enabled: true, instant_threshold: 70, instant_kinds: kinds,
        max_per_hour: 3, digest_enabled: true, digest_hour: 9, digest_count: 5
    }];
    const admin_prefs = [{ id: 1, data: options.has("eski") ? { hud } : {} }];
    return { admin_prefs, events, interests, news_items, news_reports, news_sources,
        notification_log, notification_settings, posts, projects, push_subscriptions };
}

const tables = examples();
if (options.has("bos")) {
    for (const rows of Object.values(tables)) rows.length = 0;
}
tables.news_feed = tables.news_items;
window.__yazilan = [];
const result = data => ({ data, error: null });

function matches(row, { op, column, value }) {
    const field = row[column];
    switch (op) {
        case "eq": return String(field) === String(value);
        case "neq": return String(field) !== String(value);
        case "gt": return field > value;
        case "gte": return field >= value;
        case "contains": return value.every(v => field?.includes(v));
    }
}

class Query {
    constructor(table) {
        this.table = table;
        this.op = "select";
        this.filters = [];
        this.orders = [];
        this.start = 0;
    }

    select(columns = "*", options = {}) {
        this.columns = columns;
        this.options = options;
        return this;
    }

    write(op, values) {
        this.op = op;
        this.values = values;
        return this;
    }

    insert(values) { return this.write("insert", values); }
    update(values) { return this.write("update", values); }
    delete() { return this.write("delete", null); }
    upsert(values, { onConflict = "id" } = {}) {
        this.conflict = onConflict;
        return this.write("upsert", values);
    }

    filter(op, column, value) {
        this.filters.push({ op, column, value });
        return this;
    }

    eq(c, v) { return this.filter("eq", c, v); }
    neq(c, v) { return this.filter("neq", c, v); }
    gt(c, v) { return this.filter("gt", c, v); }
    gte(c, v) { return this.filter("gte", c, v); }
    contains(c, v) { return this.filter("contains", c, v); }
    or() { return this; }
    abortSignal() { return this; }

    order(column, { ascending = true, nullsFirst = false } = {}) {
        this.orders.push({ column, ascending, nullsFirst });
        return this;
    }

    range(start, end) {
        this.start = start;
        this.end = end + 1;
        return this;
    }

    limit(size) { return this.range(this.start, this.start + size - 1); }
    single() { this.one = "single"; return this; }
    maybeSingle() { this.one = "maybe"; return this; }

    compare(a, b) {
        for (const { column, ascending, nullsFirst } of this.orders) {
            const x = a[column], y = b[column];
            if (x === y) continue;
            if (x == null) return nullsFirst ? -1 : 1;
            if (y == null) return nullsFirst ? 1 : -1;
            return (x < y ? -1 : 1) * (ascending ? 1 : -1);
        }
        return 0;
    }

    apply(rows, selected) {
        const { op, values, table, filters } = this;
        if (op === "delete") {
            for (const row of selected) rows.splice(rows.indexOf(row), 1);
        } else if (op === "update") {
            for (const row of selected) {
                Object.assign(row, values);
                if (table === "posts") row.updated_at = new Date().toISOString();
            }
        } else {
            selected = [values].flat().map(value => {
                const existing = op === "upsert" && rows.find(r => r[this.conflict] === value[this.conflict]);
                if (existing) return Object.assign(existing, value);
                const id = Math.max(0, ...rows.map(r => Number(r.id) || 0)) + 1;
                const row = { id, created_at: new Date().toISOString(), ...value };
                if (table === "posts") row.updated_at = row.created_at;
                rows.push(row);
                return row;
            });
        }
        window.__yazilan.push(structuredClone({ table, op, values, filters }));
        return selected;
    }

    async run() {
        const { table, op, values, options, columns } = this;
        const rows = tables[table];
        if (op !== "select") {
            const slow = table === "news_items" && op === "update" && values.status === "read";
            await new Promise(resolve => setTimeout(resolve, slow ? 150 : 10));
        }
        // Denemede hata üretmek için: window.__hata = "news_items" o tabloya yazmayı reddeder
        if (op !== "select" && window.__hata === table) return { data: null, error: new Error("Deneme hatası"), count: null };
        let selected = rows.filter(row => this.filters.every(f => matches(row, f)));
        if (op !== "select") selected = this.apply(rows, selected);
        const count = options?.count === "exact" ? selected.length : null;
        if (options?.head || !columns) return { ...result(null), count };
        let data = selected.sort((a, b) => this.compare(a, b)).slice(this.start, this.end);
        if (columns !== "*") {
            const keys = columns.split(",").map(key => key.trim());
            data = data.map(row => Object.fromEntries(keys.map(key => [key, row[key]])));
        }
        if (this.one) {
            if (data.length > 1 || (!data.length && this.one === "single")) {
                return { data: null, error: new Error("Tek kayıt bekleniyor"), count };
            }
            data = data[0] ?? null;
        }
        return { ...result(structuredClone(data)), count };
    }

    then(resolve, reject) {
        this.promise ??= this.run();
        return this.promise.then(resolve, reject);
    }
}

export function createClient() {
    const user = { id: "ornek", email: "ornek@ornek.test" };
    let session = options.has("giris") ? null : { user };
    const listeners = new Set();
    function change(event, next) {
        session = next;
        for (const listener of listeners) listener(event, session);
        return result(session);
    }
    return {
        from: table => new Query(table),
        auth: {
            getSession: async () => result({ session }),
            getUser: async () => result({ user: session?.user ?? null }),
            signInWithPassword: async () => change("SIGNED_IN", { user }),
            signOut: async () => change("SIGNED_OUT", null),
            resetPasswordForEmail: async () => result({}),
            updateUser: async () => result({ user }),
            onAuthStateChange(listener) {
                listeners.add(listener);
                return { data: { subscription: { unsubscribe: () => listeners.delete(listener) } } };
            }
        },
        async rpc(name, args) {
            if (name === "set_admin_pref") {
                const data = tables.admin_prefs[0]?.data ?? {};
                await new Query("admin_prefs").upsert({ id: 1, data: { ...data, [args.p_key]: args.p_value } });
            }
            return result({ is_admin: true, set_admin_pref: true, rescore_news: tables.news_items.length,
                get_vapid_public_key: null }[name]);
        },
        functions: {
            async invoke(name) {
                if (name === "assistant") return result({ say: "Örnek yanıt", actions: [] });
                if (name === "send-push") return result({ sent: tables.push_subscriptions.length, failed: 0 });
                return result({ inserted: 0, results: [] });
            }
        },
        storage: {
            from: () => ({
                upload: async path => result({ path }),
                getPublicUrl: path => ({ data: { publicUrl: "/yok/" + encodeURIComponent(path) } })
            })
        }
    };
}
