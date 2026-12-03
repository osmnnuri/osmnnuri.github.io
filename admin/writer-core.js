// Yazı alanının saf metin işlevleri (DOM yok; testleri tests/writer-core.test.mjs içinde).
// Düzenleme işlevleri { value, start, end } alır ve aynı biçimde yeni durumu döndürür.

// Seçimi işaretle sarar; zaten sarılıysa işareti kaldırır
export function toggleWrap({ value, start, end }, marker) {
    const n = marker.length;
    // Seçimin ucundaki boşluklar işaretin dışında kalsın: "** kalın **" Markdown'da çalışmaz
    while (start < end && /\s/.test(value[start])) start++;
    while (end > start && /\s/.test(value[end - 1])) end--;
    const selected = value.slice(start, end);
    if (value.slice(start - n, start) === marker && value.slice(end, end + n) === marker && start >= n) {
        return { value: value.slice(0, start - n) + selected + value.slice(end + n), start: start - n, end: end - n };
    }
    if (selected.length > 2 * n && selected.startsWith(marker) && selected.endsWith(marker)) {
        const inner = selected.slice(n, -n);
        return { value: value.slice(0, start) + inner + value.slice(end), start, end: start + inner.length };
    }
    return { value: value.slice(0, start) + marker + selected + marker + value.slice(end), start: start + n, end: end + n };
}

// Seçili satırların başına "- ", "> " ya da "## " koyar; hepsinde varsa kaldırır
export function toggleLinePrefix({ value, start, end }, prefix) {
    const from = value.lastIndexOf("\n", start - 1) + 1;
    const next = value.indexOf("\n", end > start && value[end - 1] === "\n" ? end - 1 : end);
    const to = next === -1 ? value.length : next;
    const lines = value.slice(from, to).split("\n");
    const has = lines.every(l => l.startsWith(prefix));
    const strip = prefix.startsWith("#") ? /^#{1,6} / : /^(?!)/;
    const changed = lines.map(l => has ? l.slice(prefix.length) : prefix + l.replace(strip, ""));
    const text = changed.join("\n");
    const result = value.slice(0, from) + text + value.slice(to);
    if (start === end) {
        const caret = Math.max(from, start + changed[0].length - lines[0].length);
        return { value: result, start: caret, end: caret };
    }
    return { value: result, start: from, end: from + text.length };
}

// Enter: listeyi / alıntıyı sürdürür, boş maddede işareti siler. Yapılacak iş yoksa null
export function continueList({ value, start, end }) {
    if (start !== end) return null;
    const from = value.lastIndexOf("\n", start - 1) + 1;
    const line = value.slice(from, start);
    const m = line.match(/^(\s*)([-*]|(\d+)\.|>) /);
    if (!m) return null;
    const lineEnd = value.indexOf("\n", start);
    const rest = value.slice(start, lineEnd === -1 ? value.length : lineEnd);
    if (!line.slice(m[0].length).trim() && !rest.trim()) {
        return { value: value.slice(0, from) + value.slice(start), start: from, end: from };
    }
    const insert = `\n${m[1]}${m[3] ? `${Number(m[3]) + 1}.` : m[2]} `;
    const caret = start + insert.length;
    return { value: value.slice(0, start) + insert + value.slice(end), start: caret, end: caret };
}

export function countWords(text) {
    return text.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
}

// Birebir eşleşen her yeri değiştirir; özel karakterler düz metindir
export function replaceAll(text, find, to) {
    if (!find) return { text, count: 0 };
    const parts = text.split(find);
    return { text: parts.join(to), count: parts.length - 1 };
}

// ----- Kelime tamamlama -----
const COMMON = `açıkçası ama ancak anlamak anlatmak aslında arkadaş arkadaşlar artık ayrıca bambaşka bazen bazı belki benim beraber birkaç birlikte
birçok boyunca böyle böylece bugün bugünlerde bununla burada çalışmak çoğunlukla çünkü çocukluk daha değil demek deneyim dolayısıyla durum düşünce
düşünmek düşünüyorum düşündüm elbette eskiden etmek fakat falan farklı genellikle gerçek gerçekten geçenlerde gelecek gün günlük güzel hakkında halbuki
hatırlıyorum hatta hayat hayatım hayatımda hemen henüz herhalde herkes hiçbir hikâye hissediyorum hissetmek içinde ihtiyaç insan insanlar insanların
istiyorum itiraf kadar karar karşı kendi kendim kendimi kendime kesinlikle konuşmak kısacası mesela mümkün neden nedense neredeyse nihayet olarak olduğu
olduğunu önce öğrendim öğrenmek özellikle paylaşmak proje projeler rağmen sadece sanırım sonra sonuçta sonunda sürekli şimdi şöyle tabii tamamen teknoloji
tekrar uygulama uzun üniversite üzerine üzerinden yaklaşık yalnızca yapmak yaşamak yaşıyorum yazmak yazılım yeniden yıllar yıllardır yine zaman zamanla`.split(/\s+/);

const lower = (s) => s.toLocaleLowerCase("tr");

// Yazarın kendi kelimeleri sıklığa göre önce, yaygın kelimeler sonra gelir
export function buildIndex(texts) {
    const counts = new Map(COMMON.map(w => [w, 0.5]));
    for (const text of texts) {
        const plain = String(text || "").replace(/https?:\/\/\S+|<[^>]+>/g, " ");
        for (const [word] of plain.matchAll(/\p{L}{5,}/gu)) {
            const w = lower(word);
            counts.set(w, (counts.get(w) || 0) + 1);
        }
    }
    return [...counts].sort((a, b) => b[1] - a[1]).map(([w]) => w);
}

// Yazılan parçayı tamamlayan harfler ("geliş" -> "tirme"); öneri yoksa ""
export function suggest(prefix, index) {
    if (prefix.length < 3) return "";
    const p = lower(prefix);
    const word = index.find(w => w.length >= p.length + 2 && w.startsWith(p));
    return word ? word.slice(p.length) : "";
}
