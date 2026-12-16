// Screenshots and a text-contrast audit of one theme, against the stubbed
// Home Assistant in harness.html, with real-looking artwork (a dark and a
// bright cover) so tinted pages can be judged.
//
// Usage: node tools/smoke/theme-shots.mjs <bundle.js> <outDir> [light|dark|auto]
// Prints every piece of text whose contrast against the colour behind it is
// under 3:1 (text over a picture or gradient is marked ~ and is approximate).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
import fs from 'node:fs';
const [bundle, outDir, theme = 'light'] = process.argv.slice(2);
const here = path.dirname(new URL(import.meta.url).pathname);
fs.mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch();

// Two covers drawn once: a dark one and a bright one.
const covers = await (async () => {
  const p = await browser.newPage({ viewport: { width: 300, height: 300 } });
  const make = async (css) => { await p.setContent(`<body style="margin:0;width:300px;height:300px;background:${css}"></body>`); return p.screenshot(); };
  const out = [await make('radial-gradient(circle at 30% 30%, #b3541e, #3b1c0a 70%, #120805)'), await make('linear-gradient(135deg, #ffe27a, #ff9ecb 55%, #9fd8ff)')];
  await p.close(); return out;
})();

const audit = () => {
  const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const parse = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const over = (top, under) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + under[i] * (1 - a)).concat(1); };
  const parentOf = (el) => el.parentElement || (el.getRootNode() instanceof ShadowRoot ? el.getRootNode().host : null);
  const bgOf = (el) => { const layers = []; let approx = false; for (let e = el; e; e = parentOf(e)) { const cs = getComputedStyle(e); if (cs.backgroundImage !== 'none') approx = true; const c = parse(cs.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] === 1) break; } } let base = [17, 17, 17, 1]; for (const l of layers.reverse()) base = over(l, base); return { base, approx }; };
  const res = {};
  const walk = (root) => { for (const el of root.querySelectorAll('*')) {
    if (el.shadowRoot) walk(el.shadowRoot);
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
    let hidden = false; for (let e = el; e; e = parentOf(e)) { const c = getComputedStyle(e); if (c.display === 'none' || c.visibility === 'hidden' || Number(c.opacity) < 0.1) { hidden = true; break; } } if (hidden) continue;
    const fg0 = parse(cs.color); if (!fg0) continue; const { base, approx } = bgOf(el); const fg = over(fg0, base);
    const [a, b] = [lum(fg), lum(base)].sort((x, y) => y - x); const ratio = (a + 0.05) / (b + 0.05);
    if (ratio < 3) { const host = el.getRootNode().host; const key = (host ? host.localName + ' ' : '') + el.localName + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : ''); if (!res[key] || ratio < res[key].ratio) res[key] = { ratio: Math.round(ratio * 100) / 100, approx, fg: cs.color, bg: `rgb(${base.slice(0, 3).map(Math.round).join(', ')})`, text: el.textContent.trim().slice(0, 24) }; }
  } };
  walk(document);
  return res;
};

const findings = {};
for (const vp of [{ name: 'desktop', width: 1400, height: 900 }, { name: 'mobile', width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, hasTouch: vp.name === 'mobile', isMobile: vp.name === 'mobile' });
  const page = await ctx.newPage();
  await page.route('https://img.test/**', (route) => { const u = route.request().url(); let h = 0; for (const c of u.replace(/\/\d+\//, '/')) h = (h * 31 + c.charCodeAt(0)) >>> 0; route.fulfill({ status: 200, contentType: 'image/png', body: covers[h % 2] }); });
  await page.route(/^https?:\/\/(?!img\.test)/, (route) => route.abort());
  page.on('pageerror', (e) => console.log(`[${vp.name}] pageerror: ${String(e).slice(0, 300)}`));
  await page.addInitScript((t) => { window.__cardConfig = { entity: 'media_player.spotify_test', appearance: { theme: t === 'auto' ? 'auto' : t } }; }, theme);
  await page.goto('file://' + path.join(here, 'harness.html'));
  if (theme === 'auto') await page.evaluate(() => { const ha = document.querySelector('home-assistant'); const mk = window.__makeHass; window.__makeHass = (...a) => ({ ...mk(...a), themes: { darkMode: false } }); ha.hass = window.__makeHass(1); });
  await page.addScriptTag({ path: bundle });
  await page.waitForFunction(() => !!document.querySelector('spotify-browser-app'), null, { timeout: 15000 });
  await sleep(1200);
  await page.evaluate(() => window.dispatchEvent(new Event('spotify-browser-open')));
  await sleep(2500);
  const shot = async (name) => { await sleep(300); await page.screenshot({ path: path.join(outDir, `${theme}-${vp.name}-${name}.png`) }); const f = await page.evaluate(audit); for (const [k, v] of Object.entries(f)) (findings[k] ||= { ...v, where: [] }).where.push(`${vp.name}-${name}`); };
  const app = (fn) => page.evaluate(new Function(`const a = document.querySelector('spotify-browser-app'); const deep = (root, sel) => { for (const el of root.querySelectorAll('*')) { if (el.matches(sel)) return el; if (el.shadowRoot) { const r = deep(el.shadowRoot, sel); if (r) return r; } } return null; }; return (${fn})(a, deep);`));
  const nav = (id, data) => page.evaluate(([id, data]) => document.querySelector('spotify-browser-app').router.navigateTo(id, data ?? null), [id, data ?? null]);
  const flag = async (name, f, ms = 1200) => { await app(`(a) => { a.${f} = true; }`); await sleep(ms); await shot(name); await app(`(a) => { a._closeAllPopups(); a.${f} = false; }`); await sleep(500); };
  await shot('home');
  await nav('playlist:p3'); await sleep(2500); await shot('playlist');
  await app(`(a, deep) => { const b = deep(a.shadowRoot, '.track-action-btn[data-action="menu"]'); if (b) b.click(); }`); await sleep(900); await shot('track-menu'); await app(`(a) => a._closeAllPopups()`); await sleep(400);
  await nav('album:al1'); await sleep(2200); await shot('album');
  await nav('artist:ar1'); await sleep(2500); await shot('artist');
  await nav('likedsongs'); await sleep(2200); await shot('liked');
  await nav('library'); await sleep(1800); await shot('library');
  await nav('search', { query: 'abc' }); await sleep(2000); await shot('search');
  await app(`(a) => a._openDevicePicker({ refresh: true })`); await sleep(1500); await shot('device-picker'); await app(`(a) => a._closeAllPopups()`); await sleep(400);
  await flag('device-manager', '_deviceManagerVisible', 1500);
  await flag('reorder', '_reorderVisible');
  await flag('account', '_accountSheetVisible');
  await app(`(a) => { a._playlistPickerTrack = { id: 't1', uri: 'spotify:track:t1', name: 'Track 1' }; a._playlistPickerVisible = true; }`); await sleep(1500); await shot('playlist-picker'); await app(`(a) => { a._closeAllPopups(); }`); await sleep(400);
  if (vp.name === 'desktop') { await flag('queue', '_queueVisible'); await flag('menu', '_menuVisible'); }
  else {
    await flag('connect', '_connectPanelVisible'); await flag('mobile-queue', '_mobileQueueVisible');
    await app(`(a, deep) => { const mp = deep(a.shadowRoot, '.mini-player-art'); if (mp) mp.click(); }`); await sleep(1500); await shot('nowplaying');
  }
  await ctx.close();
}
await browser.close();
const rows = Object.entries(findings).sort((a, b) => a[1].ratio - b[1].ratio);
for (const [k, v] of rows) console.log(`${v.approx ? '~' : ' '}${String(v.ratio).padEnd(5)} ${k}  fg=${v.fg} bg=${v.bg}  "${v.text}"  [${v.where.slice(0, 3).join(', ')}${v.where.length > 3 ? ', +' + (v.where.length - 3) : ''}]`);
console.log(`${rows.length} low-contrast text styles (${theme})`);
