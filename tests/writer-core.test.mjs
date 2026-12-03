import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// Depoda package.json yok; .js dosyası tarayıcıdaki gibi ES modülü olarak yüklenir
const source = readFileSync(new URL("../admin/writer-core.js", import.meta.url), "utf8");
const { toggleWrap, toggleLinePrefix, continueList, countWords, replaceAll, buildIndex, suggest } =
    await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);

// "|" imleç, iki "|" seçim
const S = (s) => { const a = s.indexOf("|"), b = s.lastIndexOf("|"); return { value: s.replaceAll("|", ""), start: a, end: a === b ? a : b - 1 }; };
const same = (state, expected) => assert.deepEqual(state, S(expected));

test("kalın: sarar, tekrar basınca kaldırır", () => {
    same(toggleWrap(S("bu |çok| iyi"), "**"), "bu **|çok|** iyi");
    same(toggleWrap(S("bu **|çok|** iyi"), "**"), "bu |çok| iyi");
    same(toggleWrap(S("bu |**çok**| iyi"), "**"), "bu |çok| iyi");
    same(toggleWrap(S("bu |çok |iyi"), "**"), "bu **|çok|** iyi");
    same(toggleWrap(S("|"), "**"), "**||**");
    same(toggleWrap(S("**|**"), "**"), "|");
});

test("satır işareti: ekler, kaldırır, başlık düzeyini değiştirir", () => {
    same(toggleLinePrefix(S("bir\ni|ki"), "- "), "bir\n- i|ki");
    same(toggleLinePrefix(S("- i|ki"), "- "), "i|ki");
    same(toggleLinePrefix(S("|a\nb|\nc"), "> "), "|> a\n> b|\nc");
    same(toggleLinePrefix(S("### x|"), "## "), "## x|");
    same(toggleLinePrefix(S("|"), "## "), "## |");
});

test("Enter listeyi sürdürür, boş maddede bitirir", () => {
    same(continueList(S("- süt|")), "- süt\n- |");
    same(continueList(S("9. süt|")), "9. süt\n10. |");
    same(continueList(S("> söz|")), "> söz\n> |");
    same(continueList(S("- a\n- |")), "- a\n|");
    assert.equal(continueList(S("düz yazı|")), null);
    assert.equal(continueList(S("|- a")), null);
});

test("kelime sayısı işaretleri saymaz", () => {
    assert.equal(countWords("# Merhaba  dünya - 2026\n"), 3);
    assert.equal(countWords(""), 0);
});

test("bul-değiştir özel karakterleri düz metin sayar", () => {
    assert.deepEqual(replaceAll("a.b.c", ".", "$&"), { text: "a$&b$&c", count: 2 });
    assert.deepEqual(replaceAll("abc", "", "x"), { text: "abc", count: 0 });
});

test("tamamlama: Türkçe harfler, yazarın kelimeleri önce", () => {
    const index = buildIndex(["İstanbul İstanbul ışıklar", "https://ornek.com/gizlibaglanti"]);
    assert.equal(suggest("İst", index), "anbul");
    assert.equal(suggest("IŞIK", index), "lar");
    assert.equal(suggest("is", index), "");
    assert.equal(suggest("gizli", index), "");
    assert.equal(suggest("düşünü", buildIndex([])), "yorum");
});
