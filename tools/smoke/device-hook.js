// On-device test hook, appended to a test build (never to the released bundle).
// Build:  npx esbuild index.js --bundle --minify --outfile=x.min.js
//         sed "s/spotify-/spotifyx-/g" x.min.js > x.js   (so it can sit beside the HACS install)
//         sed "s/__LABEL__/after/" tools/smoke/device-hook.js >> x.js
// Use:    <dashboard url>?sbt=<pageId>[&sbpop=<flag|devices|trackmenu|picker>]  opens a page / popup
//         &sbtheme=dark|light|auto overrides appearance.theme for the visit
//         <dashboard url>?sbt=dump&sbpages=library,search~abc,playlist:<id>,...
//         walks the app and posts a hash of every computed colour per component as the
//         persistent notification sbtest_<label>; two builds that look the same post the
//         same hashes. &sbc=<component tag> lists that component element by element.
;(() => {
  // Test-build hook (not in the released bundle). ?sbt=<pageId> opens a page,
  // &sbpop=<flag|devices|trackmenu> opens a popup, ?sbt=dump walks the app and
  // posts a per-component hash of every computed colour as a persistent
  // notification (id sbtest_<label>); &sbc=<tag> lists that component's values.
  const q = new URLSearchParams(location.search); const t = q.get('sbt'); if (!t) return;
  const LABEL = '__LABEL__';
  const P = ['color','background-color','background-image','border-top-color','border-right-color','border-bottom-color','border-left-color','outline-color','box-shadow','text-shadow','fill','stroke','caret-color','text-decoration-color','-webkit-text-fill-color','backdrop-filter','filter'];
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const deep = (root, sel) => { for (const el of root.querySelectorAll('*')) { if (el.matches(sel)) return el; if (el.shadowRoot) { const r = deep(el.shadowRoot, sel); if (r) return r; } } return null; };
  let _app = null; const app = () => (_app && _app.isConnected) ? _app : (_app = document.querySelector('spotifyx-browser-app') || deep(document, 'spotifyx-browser-app'));
  const acc = {};
  const snap = () => {
    const read = (el, pseudo, comp, key) => { const cs = getComputedStyle(el, pseudo); if (pseudo && pseudo !== '::placeholder' && cs.content === 'none') return; const v = P.map(p => cs.getPropertyValue(p)).join('|').replace(/url\([^)]*\)/g, 'url()'); ((acc[comp] ||= {})[key] ||= new Set()).add(v); };
    const walk = (root, comp) => { for (const el of root.children) { if (el.tagName === 'STYLE' || el.tagName === 'SCRIPT') continue;
      const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).sort().join('.') : '';
      const par = el.parentElement ? el.parentElement.tagName.toLowerCase() + (typeof el.parentElement.className === 'string' ? '.' + el.parentElement.className.trim().split(/\s+/).sort().join('.') : '') : '';
      const key = par + '>' + el.tagName.toLowerCase() + cls;
      read(el, null, comp, key); read(el, '::before', comp, key + '::before'); read(el, '::after', comp, key + '::after');
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') read(el, '::placeholder', comp, key + '::placeholder');
      if (el.shadowRoot) walk(el.shadowRoot, el.tagName.toLowerCase()); walk(el, comp); } };
    const a = app(); if (a) { read(a, null, 'host', 'app'); walk(a.shadowRoot, 'app'); }
  };
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const pop = async (name) => { const a = app();
    if (name === 'devices') a._openDevicePicker({ refresh: true });
    else if (name === 'trackmenu') { const b = deep(a.shadowRoot, '.track-action-btn[data-action="menu"]'); if (b) b.click(); }
    else if (name === 'picker') { a._playlistPickerTrack = { id: '11dFghVXANMlKmJXsNCbNl', uri: 'spotify:track:11dFghVXANMlKmJXsNCbNl', name: 'Test' }; a._playlistPickerVisible = true; }
    else a[name] = true; };
  const unpop = async (name) => { const a = app(); a._closeAllPopups?.(); if (name.startsWith('_')) a[name] = false; await sleep(500); };
  (async () => {
    for (let i = 0; i < 100 && !(app() && app().router); i++) await sleep(300);
    await sleep(4000);
    const a = app(); if (!a) return;
    const th = q.get('sbtheme'); if (th) { a.config.appearance.theme = th; a._applyTheme(true); }
    const nav = (id, data) => a.router.navigateTo(id, data ?? null);
    if (t !== 'dump') { const [id, arg] = t.split('~'); if (id !== 'home') { await nav(id, arg ? { query: arg } : null); } const p = q.get('sbpop'); if (p) { await sleep(3500); await pop(p); } return; }
    const pages = (q.get('sbpages') || '').split(',').filter(Boolean);
    const log = [];
    snap(); log.push('home');
    for (const pg of pages) { const [id, arg] = pg.split('~'); try { await nav(id, arg ? { query: arg } : null); await sleep(4500); snap(); log.push(id); if (id.startsWith('playlist:')) { await pop('trackmenu'); await sleep(1200); snap(); await unpop('x'); log.push('trackmenu'); } } catch (e) { log.push('ERR ' + id + ' ' + e.message); } }
    for (const p of ['devices', '_deviceManagerVisible', '_reorderVisible', '_accountSheetVisible', '_queueVisible', '_menuVisible', 'picker']) { try { await pop(p); await sleep(1800); snap(); await unpop(p); log.push(p); } catch (e) { log.push('ERR ' + p + ' ' + e.message); } }
    const only = q.get('sbc'); let msg;
    if (only) msg = Object.entries(acc[only] || {}).map(([k, s]) => k + ' = ' + [...s].sort().map(hash).join(',')).sort().join('\n');
    else msg = Object.entries(acc).map(([c, m]) => c + ' ' + Object.keys(m).length + ' ' + hash(Object.entries(m).map(([k, s]) => k + '=' + [...s].sort().join('~')).sort().join('\n'))).sort().join('\n');
    const undef = []; const cs = getComputedStyle(a); for (const n of ['--spf-brand','--spf-bg','--spf-text-main','--spf-ink-rgb','--spf-on-brand','--spf-scrim-rgb']) if (!cs.getPropertyValue(n).trim()) undef.push(n);
    msg = 'label=' + LABEL + ' theme=' + a.getAttribute('theme') + ' haDark=' + a.hass?.themes?.darkMode + ' ' + innerWidth + 'x' + innerHeight + ' dpr=' + devicePixelRatio + ' walked=' + log.join(',') + ' undefinedAtRoot=' + undef.join(',') + '\n' + msg;
    const ha = document.querySelector('home-assistant');
    await ha.hass.callService('persistent_notification', 'create', { notification_id: 'sbtest_' + LABEL + (only ? '_' + only : ''), title: 'sbtest ' + LABEL, message: '```\n' + msg + '\n```' });
    const d = document.createElement('div'); d.textContent = 'sbtest ' + LABEL + ' done'; d.style.cssText = 'position:fixed;top:0;left:0;z-index:999999;background:#0a0;color:#fff;font:20px sans-serif;padding:6px 12px'; document.body.appendChild(d);
  })();
})();
