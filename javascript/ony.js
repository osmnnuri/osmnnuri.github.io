/* Sitenin ortak davranışları: tema, yazılan logo, bildirim, Ryu, kopyalama */
(() => {
    const root = document.documentElement;
    const base = new URL('../', document.currentScript.src);
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const device = matchMedia('(prefers-color-scheme: dark)');

    // --- Tema ---
    let chosen;
    try { chosen = localStorage.getItem('ony-tema'); } catch {}
    if (!['light', 'dark'].includes(chosen)) chosen = null;
    const set = theme => {
        root.dataset.theme = theme;
        $('meta[name="theme-color"]').content = theme === 'dark' ? '#101315' : '#ffffff';
        $$('[data-tema]').forEach(b => b.setAttribute('aria-label', theme === 'dark' ? 'Gündüz temasına geç' : 'Gece temasına geç'));
    };
    set(chosen || (device.matches ? 'dark' : 'light'));
    device.addEventListener?.('change', e => { if (!chosen) set(e.matches ? 'dark' : 'light'); });
    $$('[data-tema]').forEach(b => b.addEventListener('click', () => {
        chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('ony-tema', chosen); } catch {}
        const next = chosen;
        if (!document.startViewTransition || calm.matches) return set(next);
        document.startViewTransition(() => set(next));
    }));

    // --- Logo: tek kalınlıkta iki çizgi, yazılarak çizilir ---
    const mark = $('.navbar .ony');
    const loader = () => `<svg class="loader" viewBox="0 0 238 122" role="img" aria-label="Yükleniyor">${mark.innerHTML}</svg>`;
    const write = () => {
        if (calm.matches || mark.classList.contains('yaz')) return;
        mark.classList.add('yaz');
        mark.lastElementChild.addEventListener('animationend', () => mark.classList.remove('yaz'), { once: true });
    };
    if (!('acilis' in root.dataset)) write(); // açılış animasyonunda logo zaten yazılıyor
    mark.parentElement.addEventListener('pointerenter', write);

    // --- Ryu, bildirim, kopyalama ---
    const ryu = () => `<img src="${new URL('görseller/ryu/ryu-on.webp', base)}" alt="" width="252" height="378">`;
    let timer;
    const toast = text => {
        let el = $('.toast');
        if (!el) {
            el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
            el.innerHTML = ryu() + '<div></div>'; document.body.append(el); el.offsetWidth;
        }
        el.lastElementChild.textContent = text; el.classList.add('on');
        clearTimeout(timer); timer = setTimeout(() => el.classList.remove('on'), 3000);
    };
    $$('[data-kopyala]').forEach(b => b.addEventListener('click', async () => {
        let ok = true;
        try { await navigator.clipboard.writeText(b.dataset.kopyala); }
        catch { // Pano izni yoksa eski yöntem
            const t = document.createElement('textarea');
            t.value = b.dataset.kopyala; t.style.cssText = 'position:fixed;opacity:0';
            document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); b.focus();
        }
        toast(ok ? 'E-posta adresi kopyalandı' : 'Kopyalanamadı, adrese tıklayabilirsin');
    }));

    window.ony = { toast, loader, ryu };
})();
