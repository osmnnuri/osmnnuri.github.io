// Paneldeki satırların çizimi ve kısa metinler. DOM'a ve veritabanına dokunmaz; sınaması tests/view-core.test.mjs
export const KIND_LABELS = { haber: "Haber", ilan: "İlan", firsat: "Fırsat" };

export function esc(value) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value ?? "").replace(/[&<>"']/g, c => entities[c]);
}

export function safeUrl(value) {
    try {
        const url = new URL(value);
        if (["http:", "https:"].includes(url.protocol)) return url.href;
    } catch {
        return "#";
    }
    return "#";
}

export function timeAgo(iso, now = Date.now()) {
    const seconds = (now - Date.parse(iso)) / 1000;
    if (!Number.isFinite(seconds)) return "";
    if (seconds < 60) return "az önce";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} dakika önce`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} saat önce`;
    if (seconds < 86400 * 7) return `${Math.floor(seconds / 86400)} gün önce`;
    return new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

export function statusLine({ unread, last }, now) {
    const count = unread ? `${unread} okunmamış` : "Okunmamış haber yok";
    return count + ", " + (last ? "son güncelleme " + timeAgo(last, now) : "henüz güncellenmedi");
}

export function filterLabel({ interest, sort, relevant }) {
    const labels = [interest, sort === "new" && "en yeni", !relevant && "ilgisizler dahil"].filter(Boolean);
    return labels.length ? "Süzgeç: " + labels.join(", ") : "Süzgeç";
}

const paragraph = text => text ? `<p>${esc(text)}</p>` : "";

function toggle(lead, title, metadata, body) {
    return `<button type="button" class="row" data-act="toggle" aria-expanded="false">
        <span class="lead">${lead}</span><span class="t">${esc(title)}</span><span class="m">${esc(metadata.filter(Boolean).join(", "))}</span>
    </button><div class="item-body" hidden>${body}</div>`;
}

export function newsRowHtml(n, now) {
    const saved = n.status === "saved";
    const state = saved ? " is-saved" : n.status === "new" ? "" : " is-read";
    const rank = Math.round(Number(n.rank) || 0);
    const score = rank >= 50 ? `<strong>${rank}</strong>` : rank;
    const metadata = [KIND_LABELS[n.kind], n.source_name, timeAgo(n.published_at || n.fetched_at, now)];
    const body = `${paragraph(n.summary)}${paragraph(n.matched?.length && `Eşleşen ilgi alanı: ${n.matched.join(", ")}`)}
        <div class="acts">
            <a class="btn primary" data-act="open" href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer">Haberi aç</a>
            <button type="button" class="btn" data-act="save">${saved ? "Kaydedildi" : "Kaydet"}</button>
            <button type="button" class="btn" data-act="draft">Nota çevir</button>
            <button type="button" class="btn" data-act="dismiss">Gizle</button>
        </div>`;
    return `<article class="item${state}" data-id="${esc(n.id)}">${toggle(score, n.title, metadata, body)}</article>`;
}

export function eventRowHtml(e, today, now = Date.now()) {
    const date = new Date(e.deadline || "");
    let day = "—";
    let remaining = "";
    if (Number.isFinite(date.getTime())) {
        day = date.toLocaleDateString("tr-TR", { day: "numeric", month: "short", timeZone: "UTC" });
        const days = Math.round((date - Date.parse(today)) / 86400000);
        const start = e.source === "ctftime";
        if (days > 0) remaining = `${start ? "başlamasına" : "son başvuruya"} ${days} gün`;
        else if (days === 0) remaining = start ? "bugün başlıyor" : "son başvuru bugün";
        else remaining = start ? "başladı" : "başvuru süresi doldu";
    }
    const metadata = [e.kind, e.source, remaining, now - Date.parse(e.first_seen_at) < 86400000 && "yeni"];
    const body = `${paragraph(e.location)}${paragraph(e.dates && `Tarih: ${e.dates}`)}
        <div class="acts"><a class="btn primary" href="${esc(safeUrl(e.url))}" target="_blank" rel="noopener noreferrer">Etkinliği aç</a></div>`;
    return `<article class="item">${toggle(day, e.title, metadata, body)}</article>`;
}

export function projectRowHtml(p, i, total, siteRoot) {
    const categories = { app: "Mobil Uygulama", game: "Mobil Oyun", web: "Web", other: "Diğer" };
    let cover = "";
    const src = p.cover_images?.[0]?.src;
    if (src) {
        try {
            const url = safeUrl(new URL(src, siteRoot));
            if (url !== "#") cover = `<img src="${esc(url)}" alt="">`;
        } catch {
            cover = "";
        }
    }
    return `<article class="item" data-id="${esc(p.id)}">
        <button type="button" class="row" data-edit>
            <span class="lead">${cover}</span><span class="t">${esc(p.title)}</span>
            <span class="m">${esc(p.type_label || categories[p.category] || p.category)}, ${p.featured ? "öne çıkan, " : ""}${p.published ? "yayında" : "yayında değil"}</span>
        </button>
        <button type="button" data-move="-1"${i === 0 ? " disabled" : ""} aria-label="Yukarı taşı">↑</button>
        <button type="button" data-move="1"${i === total - 1 ? " disabled" : ""} aria-label="Aşağı taşı">↓</button>
    </article>`;
}

export function postRowHtml(p, now) {
    const kinds = { yazi: "Yazı", rapor: "Rapor", not: "Not" };
    const published = p.status === "published";
    const date = timeAgo(published ? p.published_at : p.updated_at, now);
    return `<article class="item" data-id="${esc(p.id)}">
        <button type="button" class="row" data-edit>
            <span class="lead">${esc(kinds[p.kind] || p.kind)}</span><span class="t">${esc(p.title)}</span>
            <span class="m">${published ? "Yayında" : "Taslak"}, ${date}</span>
        </button>
        ${published ? `<a href="../blog/yazi.html?s=${esc(encodeURIComponent(p.slug))}" target="_blank" rel="noopener">Görüntüle</a>` : ""}
    </article>`;
}

export function statusQueue(write) {
    const pending = new Map();
    return (id, status) => {
        const previous = pending.get(id) || Promise.resolve();
        const next = previous.catch(() => {}).then(() => write(id, status)).finally(() => {
            if (pending.get(id) === next) pending.delete(id);
        });
        pending.set(id, next);
        return next;
    };
}
