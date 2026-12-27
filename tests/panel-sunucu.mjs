import { createServer } from "node:http";
import { readFile, realpath, stat } from "node:fs/promises";
import { extname, join, relative, isAbsolute } from "node:path";

const root = await realpath(new URL("../", import.meta.url));
const types = {
    ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
    ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json",
    ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
    ".woff2": "font/woff2", ".ico": "image/x-icon"
};

// Gerçek sunucuya asla bağlanılmasın: adres ya da içe aktarma bulunup değiştirilemezse 500 döner
const REWRITES = {
    "javascript/supabase-config.js": [
        [/url: "https:\/\/[\w.-]+"/, 'url: "http://127.0.0.1:5520/yok"'],
        [/key: "[^"]+"/, 'key: "sahte"'],
    ],
    "admin/admin.js": [
        [/from "https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/[^"]+"/, 'from "/tests/sahte-supabase.js"'],
    ],
};

createServer(async (req, res) => {
    const fail = code => res.writeHead(code).end();
    try {
        const path = decodeURIComponent(req.url.split("?")[0]).replaceAll("\\", "/");
        if (path.split("/").some(part => part.startsWith(".")) || path.includes(":")) return fail(403);
        res.setHeader("Cache-Control", "no-store");
        res.setHeader("Access-Control-Allow-Origin", "*"); // GitHub Pages de gönderir; yalıtılmış önizleme görselleri okuyabilsin
        let file = await realpath(join(root, path));
        if ((await stat(file)).isDirectory()) file = await realpath(join(file, "index.html"));
        const local = relative(root, file);
        if (isAbsolute(local) || local.startsWith("..") || local.split(/[\\/]/).some(p => p.startsWith("."))) return fail(403);
        const type = types[extname(file)];
        if (!type) return fail(404);
        const route = local.replaceAll("\\", "/").toLowerCase();
        let content = await readFile(file);
        for (const [pattern, replacement] of REWRITES[route] ?? []) {
            const source = content.toString();
            if (!pattern.test(source)) return fail(500);
            content = source.replace(pattern, replacement);
        }
        if (route in REWRITES && /supabase\.co|@supabase\//.test(content)) return fail(500);
        res.setHeader("Content-Type", type);
        res.end(content);
    } catch {
        fail(404);
    }
}).listen(5520, "127.0.0.1", () => console.log("http://127.0.0.1:5520/admin/"));
