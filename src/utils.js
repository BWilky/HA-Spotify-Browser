export function msToTime(duration) {
    if (!duration) return '--:--';
    const seconds = Math.floor((duration / 1000) % 60);
    const minutes = Math.floor((duration / (1000 * 60)) % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

/* --- Debug logging --- */

let _debug = false;

/** Enable/disable debugLog output (wired from the card's `debug: true` config). */
export function setDebug(v) { _debug = !!v; }

/** Informational console.log, emitted only when debug mode is enabled. */
export function debugLog(...args) {
    if (_debug) console.log('[SpotifyBrowser]', ...args);
}

/**
 * @template {(...args: any[]) => void} F
 * @param {F} func
 * @param {number} wait  ms
 * @returns {(this: unknown, ...args: Parameters<F>) => void}  calls `func` with the caller's `this`
 */
export function debounce(func, wait) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

export function fireHaptic(hapticType) {
    const event = new CustomEvent("haptic", {
        detail: hapticType,
        bubbles: true,
        composed: true,
    });
    window.dispatchEvent(event);
}

/* --- Library sort preference --- */

const SORT_KEYS = {
    playlist: 'spf-playlist-sort',
    album: 'spf-album-sort',
    artist: 'spf-artist-sort',
};

/**
 * Per-device, per-bucket ordering for library/picker/home lists:
 *   'recents' (default) — Spotify's native library order (newest-added /
 *                         last-followed first)
 *   'alpha'             — SpotifyPlus's client-side A–Z sort
 */
export function getLibrarySort(type = 'playlist') {
    try {
        return localStorage.getItem(SORT_KEYS[type] || SORT_KEYS.playlist) === 'alpha' ? 'alpha' : 'recents';
    } catch (_) {
        return 'recents';
    }
}

export function setLibrarySort(type, value) {
    try {
        localStorage.setItem(SORT_KEYS[type] || SORT_KEYS.playlist, value === 'alpha' ? 'alpha' : 'recents');
    } catch (_) { /* private mode etc. — preference just won't persist */ }
}

/**
 * Service params for the favorites/followed services honoring the sort
 * preference. Note: with A–Z + offset paging the integration sorts each page
 * independently (pre-existing quirk); Recents pages consistently.
 */
export function librarySortParams(type = 'playlist') {
    return { sort_result: getLibrarySort(type) === 'alpha' };
}

export function getPlaylistSort() { return getLibrarySort('playlist'); }
export function setPlaylistSort(value) { setLibrarySort('playlist', value); }
export function playlistSortParams() { return librarySortParams('playlist'); }

/* --- SpotifyPlus response helpers --- */

/**
 * Unwraps a `get_spotify_connect_devices` response into a raw device array.
 * Handles all observed shapes: { result: { Items: [...] } }, { result: [...] }, [...].
 */
export function parseDeviceItems(response) {
    if (!response) return [];
    if (Array.isArray(response)) return response;
    if (Array.isArray(response.result)) return response.result;
    if (Array.isArray(response.result?.Items)) return response.result.Items;
    return [];
}

/**
 * Unwraps a `get_player_devices` response (Spotify Web API Device objects,
 * which carry `supports_volume` — the Connect-device model from
 * get_spotify_connect_devices does not) into a raw device array.
 */
export function parseWebApiDevices(response) {
    if (!response) return [];
    if (Array.isArray(response)) return response;
    if (Array.isArray(response.result)) return response.result;
    if (Array.isArray(response.result?.devices)) return response.result.devices;
    if (Array.isArray(response.result?.Items)) return response.result.Items;
    if (Array.isArray(response.devices)) return response.devices;
    return [];
}

/**
 * A Spotify Connect device as the card lists it (see normalizeDevice).
 * @typedef {object} Device
 * @property {string} id
 * @property {string} name
 * @property {string} type       Spotify device type ('Speaker', 'CastAudio', ...)
 * @property {string|null} brand  e.g. 'Sonos' (see deviceBrand)
 * @property {boolean} isActive
 * @property {boolean} isSaved
 */

/**
 * Canonicalizes one raw API device (which may use PascalCase keys)
 * to { id, name, type, brand, isActive, isSaved }.
 * @returns {Device}
 */
export function normalizeDevice(d) {
    return {
        id: d.id || d.Id,
        name: d.name || d.Name,
        type: d.type || d.DeviceInfo?.DeviceType || 'Speaker',
        brand: deviceBrand(d),
        isActive: !!(d.is_active || d.IsActive),
        isSaved: false
    };
}

/**
 * Best-effort device brand (e.g. "Sonos") from a raw SpotifyPlus device object.
 * Used to detect Sonos targets, which need offset_position + the HA Sonos queue.
 */
export function deviceBrand(d) {
    if (!d) return null;
    return d.brand
        || d.DeviceInfo?.BrandDisplayName
        || d.DeviceInfo?.Brand
        || null;
}

/* --- Media item helpers --- */

/**
 * @typedef {object} SpotifyImage
 * @property {string} url
 * @property {number|null} [width]   null/absent on mosaic covers and user-uploaded art
 * @property {number|null} [height]
 */

/**
 * A Spotify Web API item (track, album, playlist, artist, show, episode) as
 * this code reads it. Only the fields read here are listed; real objects
 * carry more.
 * @typedef {object} SpotifyItem
 * @property {string} [uri]
 * @property {string|null} [id]
 * @property {string} [name]
 * @property {string} [type]
 * @property {SpotifyImage[]} [images]
 * @property {SpotifyItem} [album]      tracks: the album (its `images` are the track art)
 * @property {SpotifyItem[]} [artists]  tracks/albums
 * @property {number} [duration_ms]
 * @property {SpotifyItem} [track]      playlist items and play history wrap the track here
 */

/**
 * Display-size hints for pickImage/getItemImage, in source pixels. Spotify
 * serves ~640/300/64 for albums and playlists and ~640/320/160 for artists;
 * these pick the same variants Spotify's own clients use for each slot.
 */
const HI_DPI = typeof window !== 'undefined' && (window.devicePixelRatio || 1) >= 1.5;
// List rows, queue rows, mini-player (<= ~56px slots). On high-density
// screens a 64px source would be upscaled ~2-3x and look soft, so ask for the
// next size up there (300 for albums/playlists, 160 for artists); standard
// displays — including the low-power wall tablets this matters most for —
// get the 64px variant.
export const IMG_THUMB = HI_DPI ? 128 : 64;
export const IMG_CARD = 300;  // grid/carousel cards (<= ~200px slots)

/**
 * Picks the smallest image at least `minPx` wide from a Spotify `images`
 * array. With no `minPx` (or 0) it returns the first entry, which Spotify
 * lists largest-first. Entries without a numeric width (mosaic covers,
 * user-uploaded playlist art) can't be ranked: if nothing sized qualifies,
 * the first entry is returned, exactly as before. Returns '' for no images.
 * @param {any[]|null|undefined} images  a Spotify `images` array (SpotifyImage[]). Not typed as
 *   such: `best` only ever holds an entry whose width is a number, which the checker can't follow.
 * @param {number} [minPx]
 * @returns {string}
 */
export function pickImage(images, minPx = 0) {
    if (!Array.isArray(images) || images.length === 0) return '';
    if (!minPx) return images[0]?.url || '';
    let best = null;
    for (const img of images) {
        const w = img?.width;
        if (typeof w !== 'number' || w < minPx || !img.url) continue;
        if (!best || w < best.width) best = img;
    }
    return (best || images[0])?.url || '';
}

/**
 * Resolves the best image URL for a media item (track, album, playlist, artist,
 * or flattened pinned item). Returns '' when none is available. Pass `minPx`
 * (IMG_THUMB / IMG_CARD) to get a right-sized variant instead of the largest.
 */
export function getItemImage(item, type = item?.type, minPx = 0) {
    if (!item) return '';
    if (item.image) return item.image; // Flattened pinned items
    if (type === 'track' && item.album?.images?.length) return pickImage(item.album.images, minPx);
    if (item.images?.length) return pickImage(item.images, minPx);
    if (item.album?.images?.length) return pickImage(item.album.images, minPx);
    if (item.track?.album?.images?.length) return pickImage(item.track.album.images, minPx);
    return '';
}

/**
 * Extracts a canonical `spotify:track:<id>` URI from a value that may be a Sonos
 * content id (e.g. `x-sonos-spotify:spotify%3atrack%3aID?sid=12&...`) or already
 * a plain Spotify URI. Returns null when no Spotify track URI can be found.
 */
export function spotifyUriFromContentId(contentId) {
    if (!contentId) return null;
    const decoded = String(contentId).replace(/%3a/gi, ':');
    const m = decoded.match(/spotify:track:[A-Za-z0-9]+/);
    return m ? m[0] : null;
}

/**
 * Parses a spotify:<type>:<id> URI. Returns { type, id } or null.
 * @returns {{type: string, id: string}|null}
 */
export function parseSpotifyUri(uri) {
    if (!uri || typeof uri !== 'string' || !uri.startsWith('spotify:')) return null;
    const parts = uri.split(':');
    if (parts.length < 3) return null;
    return { type: parts[1], id: parts[2] };
}

/* --- Player state helpers --- */

/** The media_player state object for the given entity, or null. */
export function getPlayerStateObj(hass, entityId) {
    if (!hass || !entityId) return null;
    return hass.states[entityId] || null;
}

/** Spotify track id of the current track (any state), or null. */
export function getCurrentTrackId(hass, entityId) {
    const contentId = getPlayerStateObj(hass, entityId)?.attributes?.media_content_id;
    return contentId ? contentId.replace('spotify:track:', '') : null;
}

/** Spotify track id of the current track, only while actively playing. */
export function getPlayingTrackId(hass, entityId) {
    const stateObj = getPlayerStateObj(hass, entityId);
    if (!stateObj || stateObj.state !== 'playing') return null;
    return getCurrentTrackId(hass, entityId);
}

/**
 * When the entity's `media_position` was measured, in ms since the epoch, or
 * null. Home Assistant stamps `media_position_updated_at` each time the
 * integration reports a position (Home Assistant's own media card counts
 * from it); `last_updated` also moves on any other attribute change (a
 * volume step) while `media_position` keeps its old value, so counting from
 * it would rewind the bar. It is only the fallback, for an entity that does
 * not report the position's time.
 * @param {{last_updated?: string, attributes?: {media_position_updated_at?: string}}} stateObj
 * @returns {number|null}
 */
function positionMeasuredAt(stateObj) {
    for (const stamp of [stateObj.attributes?.media_position_updated_at, stateObj.last_updated]) {
        if (!stamp) continue;
        const ms = new Date(stamp).getTime();
        if (Number.isFinite(ms)) return ms;
    }
    return null;
}

/**
 * Current playback position in seconds for a media_player state object,
 * extrapolated forward while it is playing from when the position was
 * measured (see positionMeasuredAt): HA only updates media_position when the
 * integration reports it. Returns the raw (unclamped) position; clamp to
 * media_duration at the call site if needed.
 */
export function extrapolatedPosition(stateObj) {
    if (!stateObj) return 0;
    const attrs = stateObj.attributes || {};
    let pos = attrs.media_position || 0;
    if (stateObj.state === 'playing' && attrs.media_position !== undefined) {
        const measuredAt = positionMeasuredAt(stateObj);
        if (measuredAt !== null) pos += (Date.now() - measuredAt) / 1000;
    }
    return pos;
}

/**
 * Playback progress for a progress bar: `{ position, duration }` in seconds.
 * When HA reports a `media_duration` the position is extrapolated from the
 * entity (see extrapolatedPosition). Without one, fall back to the track
 * object: `duration_ms`, and `progress_ms` for the position when the track
 * carries it (otherwise the extrapolated entity position, usually 0). The
 * position is clamped to [0, duration] whenever a duration is known.
 * `now` (ms) defaults to the current time; pass it for a deterministic result.
 */
export function playbackProgress(stateObj, track, now) {
    const attrs = stateObj?.attributes || {};
    let position = extrapolatedPosition(stateObj);
    if (now !== undefined && stateObj?.state === 'playing'
        && attrs.media_position !== undefined && positionMeasuredAt(stateObj) !== null) {
        position -= (Date.now() - now) / 1000; // re-anchor the extrapolation at `now`
    }
    let duration = attrs.media_duration || 0;
    if (!duration && track?.duration_ms) {
        duration = track.duration_ms / 1000;
        if (typeof track.progress_ms === 'number') position = track.progress_ms / 1000;
    }
    if (!(position > 0)) position = 0;
    if (duration && position > duration) position = duration;
    return { position, duration };
}

/** True when the given context URI (playlist/album/artist) is actively playing. */
export function isContextPlaying(hass, entityId, contextUri) {
    const stateObj = getPlayerStateObj(hass, entityId);
    if (!stateObj || stateObj.state !== 'playing' || !contextUri) return false;
    const attrs = stateObj.attributes;
    return attrs.media_context_content_id === contextUri || attrs.media_content_id === contextUri;
}

/* --- Album-art accent colour --- */

const _vibrantCache = new Map();

/** Nudge a colour into a usable brightness band for a dark-UI gradient. */
function _conditionAccent(r, g, b) {
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (lum < 55) { const k = 55 / Math.max(lum, 1); r *= k; g *= k; b *= k; }
    else if (lum > 200) { const k = 200 / lum; r *= k; g *= k; b *= k; }
    return [Math.min(255, r) | 0, Math.min(255, g) | 0, Math.min(255, b) | 0];
}

/**
 * Extracts a vibrant accent colour from an image URL. Downscales to a small
 * canvas, buckets pixels by quantised colour, and picks the bucket that best
 * balances population and saturation (so we get a punchy colour, not a muddy
 * average). Returns Promise<[r,g,b]> or null (transparent/tainted/failed).
 * Results are cached per URL. Requires a CORS-readable image (Spotify's CDN
 * sends Access-Control-Allow-Origin, so crossOrigin='anonymous' works).
 */
export function getVibrantColor(url) {
    if (!url) return Promise.resolve(null);
    if (_vibrantCache.has(url)) return Promise.resolve(_vibrantCache.get(url));
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            let out = null;
            try {
                const size = 32;
                const c = document.createElement('canvas');
                c.width = c.height = size;
                // getContext() returning null throws below and is caught: out stays null.
                const ctx = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d', { willReadFrequently: true }));
                ctx.drawImage(img, 0, 0, size, size);
                const data = ctx.getImageData(0, 0, size, size).data;
                const buckets = new Map();
                for (let i = 0; i < data.length; i += 4) {
                    if (data[i + 3] < 125) continue; // skip transparent
                    const r = data[i], g = data[i + 1], b = data[i + 2];
                    // Quantise to 4 bits/channel (16 levels) for the bucket key.
                    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
                    let e = buckets.get(key);
                    if (!e) { e = { r: 0, g: 0, b: 0, n: 0 }; buckets.set(key, e); }
                    e.r += r; e.g += g; e.b += b; e.n++;
                }
                let bestScore = -1;
                buckets.forEach((e) => {
                    const r = e.r / e.n, g = e.g / e.n, b = e.b / e.n;
                    const max = Math.max(r, g, b), min = Math.min(r, g, b);
                    const light = (max + min) / 510;                 // 0..1
                    const sat = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
                    const lightWeight = Math.max(1 - Math.abs(light - 0.5) * 1.2, 0.15);
                    const score = e.n * (0.25 + sat) * lightWeight;   // populous + saturated + mid-light
                    if (score > bestScore) { bestScore = score; out = _conditionAccent(r, g, b); }
                });
            } catch (_) { out = null; } // tainted canvas, etc.
            _vibrantCache.set(url, out);
            resolve(out);
        };
        img.onerror = () => { _vibrantCache.set(url, null); resolve(null); };
        img.src = url;
    });
}

/**
 * Volume after one tap on a +/- button: round the current 0..100 level,
 * move it by `step` in `direction` (+1 / -1), clamp to 0..100.
 */
export function stepVolume(current, direction, step = 2) {
    const base = Math.round(Number(current) || 0);
    const next = base + (direction < 0 ? -1 : 1) * Math.abs(Number(step) || 0);
    return Math.max(0, Math.min(100, next));
}

/* ---- Device list helpers (Manage Devices sheet) ---- */

/** New array with the item at `from` moved to `to`; a copy when the move is a no-op or out of range. */
export function reorderList(list, from, to) {
    const out = [...list];
    if (from === to || from < 0 || to < 0 || from >= out.length || to >= out.length) return out;
    const [item] = out.splice(from, 1);
    out.splice(to, 0, item);
    return out;
}

/**
 * Index a dragged row should occupy: how many OTHER rows (by their vertical
 * midpoints, in current order) sit above the pointer. Clamped to the list.
 */
export function dragTargetIndex(midpoints, pointerY, fromIndex) {
    if (!midpoints || !midpoints.length) return 0;
    let above = 0;
    midpoints.forEach((mid, i) => { if (i !== fromIndex && mid < pointerY) above++; });
    return Math.max(0, Math.min(midpoints.length - 1, above));
}

const DEVICE_TYPE_LABELS = {
    computer: 'Computer', smartphone: 'Smartphone', phone: 'Smartphone', tablet: 'Tablet',
    tv: 'TV', speaker: 'Speaker', castaudio: 'Cast audio', castvideo: 'Cast video',
    avr: 'AVR', stb: 'Set-top box', audiodongle: 'Audio dongle',
};

/** Spotify device type → display label ("CastAudio" → "Cast audio"). Empty → "Speaker". */
export function deviceTypeLabel(type) {
    const t = String(type || '').trim();
    if (!t) return 'Speaker';
    const known = DEVICE_TYPE_LABELS[t.toLowerCase()];
    return known || (t.charAt(0).toUpperCase() + t.slice(1));
}

/** Trimmed rename, or null when empty / unchanged. */
export function normalizeRename(newName, oldName) {
    const name = String(newName ?? '').trim();
    if (!name || name === oldName) return null;
    return name;
}

/**
 * Where an anchored popover card goes. `anchor` is the trigger's viewport
 * rect (or null to center); `bounds` is the overlay's own viewport rect,
 * which doubles as the containing block for the fixed card (the browser
 * wrapper is transformed, so fixed descendants position against it, not the
 * viewport); `size` is the card's { width, height }.
 * Returns { left, top, origin } in the overlay's coordinates.
 */
export function popoverPosition(anchor, bounds, size) {
    const vw = bounds.width, vh = bounds.height;
    const w = size.width, h = size.height;
    const a = anchor ? {
        left: anchor.left - bounds.left, top: anchor.top - bounds.top,
        bottom: anchor.bottom - bounds.top,
    } : null;
    const ax = a ? a.left : (vw - w) / 2;
    const left = Math.min(Math.max(8, ax), vw - w - 8);
    let top = a ? a.bottom + 6 : (vh - h) / 2;
    if (top + h > vh - 8) top = (a ? a.top : vh) - h - 6;   // flip above
    top = Math.min(Math.max(8, top), vh - h - 8);           // clamp on screen
    const origin = a && a.top > top ? 'top left' : 'bottom left';
    return { left, top, origin };
}

/** Live devices not already in the saved list (exact id match). */
export function unsavedLiveDevices(live, saved) {
    const ids = new Set((saved || []).map(d => d.id));
    return (live || []).filter(d => !ids.has(d.id));
}

/* --- Time --- */

/** Seconds -> "m:ss" (e.g. 65 -> "1:05"). Bad/negative input renders as 0:00. */
export function formatTime(seconds) {
    if (!seconds || seconds < 0 || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

/* ---- Scroll containment ---- */

/**
 * Whether `el` can scroll further along a wheel's delta: it is a scroll
 * area on that axis (overflow auto / scroll), has more content than room,
 * and is not already at the end the wheel moves towards.
 * @param {{scrollTop:number, scrollLeft:number, scrollHeight:number, scrollWidth:number, clientHeight:number, clientWidth:number}} el
 * @param {number} dx  wheel deltaX
 * @param {number} dy  wheel deltaY
 * @param {{overflowX:string, overflowY:string}} style  el's computed style
 */
export function canScrollAlong(el, dx, dy, style) {
    const scrolls = (overflow) => overflow === 'auto' || overflow === 'scroll';
    if (dy && scrolls(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    if (dx && scrolls(style.overflowX) && el.scrollWidth > el.clientWidth + 1) {
        if (dx > 0 ? el.scrollLeft + el.clientWidth < el.scrollWidth - 1 : el.scrollLeft > 0) return true;
    }
    return false;
}

/**
 * Whether a wheel event inside `host` will scroll something inside it:
 * any element on its composed path, below `host`, that can scroll along
 * the delta. When nothing can, the browser would scroll the page behind
 * the modal instead (scroll chaining), so the caller cancels the wheel.
 * @param {WheelEvent} e
 * @param {Element} host
 * @param {(el: Element) => {overflowX:string, overflowY:string}} [getStyle]
 */
export function wheelScrollsInside(e, host, getStyle = (el) => getComputedStyle(el)) {
    return scrollsInside(e.composedPath(), e.deltaX, e.deltaY, host, getStyle);
}

/**
 * The same test for a one-finger touch drag: whether the drag from `start`
 * to the touch's current point will scroll something inside `host`. A
 * finger moving up scrolls content down, so the delta is start - current.
 * Only the drag's main axis counts (the browser locks a touch scroll to
 * one axis), so a slightly diagonal vertical drag over a carousel is
 * judged as vertical. No movement yet: true (nothing to decide).
 * @param {TouchEvent} e  a touchmove with one touch
 * @param {{x:number, y:number}} start  where the touch began (clientX/Y)
 * @param {Element} host
 * @param {(el: Element) => {overflowX:string, overflowY:string}} [getStyle]
 */
export function touchScrollsInside(e, start, host, getStyle = (el) => getComputedStyle(el)) {
    const t = e.touches[0];
    const dx = start.x - t.clientX;
    const dy = start.y - t.clientY;
    if (!dx && !dy) return true;
    const vertical = Math.abs(dy) >= Math.abs(dx);
    return scrollsInside(e.composedPath(), vertical ? 0 : dx, vertical ? dy : 0, host, getStyle);
}

/**
 * Whether any element on `path` below `host` can scroll along (dx, dy).
 * @param {EventTarget[]} path  composed path, innermost first
 * @param {number} dx
 * @param {number} dy
 * @param {Element} host
 * @param {(el: Element) => {overflowX:string, overflowY:string}} getStyle
 */
function scrollsInside(path, dx, dy, host, getStyle) {
    for (const el of path) {
        if (el === host) break;
        if (!el || el.nodeType !== 1) continue; // shadow roots, text
        if (canScrollAlong(el, dx, dy, getStyle(el))) return true;
    }
    return false;
}

/**
 * The palette to use for an appearance.theme setting. 'auto' follows Home
 * Assistant (hass.themes.darkMode) and stays dark until it says otherwise.
 * @param {string|undefined} setting dark | light | auto
 * @param {boolean|undefined} haDarkMode
 * @param {string} [search] location.search
 * @returns {'dark'|'light'}
 */
export function resolveTheme(setting, haDarkMode, search = '') {
    // ?sbtheme=dark|light|auto in the page address wins over the config, so a
    // theme can be tried on one visit without editing YAML.
    const fromUrl = /[?&]sbtheme=(dark|light|auto)(?:&|$)/i.exec(search || '');
    if (fromUrl) setting = fromUrl[1].toLowerCase();
    if (setting === 'light') return 'light';
    if (setting === 'auto') return haDarkMode === false ? 'light' : 'dark';
    return 'dark';
}

/**
 * When the Spotify rate limit that failed a read ends (ms epoch), or null if
 * a rate limit was not the cause. A limit hit before the read began is not
 * blamed: the read may have failed for a reason of its own.
 * @param {{rateLimit?: {at: number, until: number}|null}|null|undefined} api  the SpotifyApi
 * @param {number} startedAt  Date.now() when the read began
 * @returns {number|null}
 */
export function rateLimitEnd(api, startedAt) {
    const limit = api?.rateLimit;
    return limit && limit.at >= startedAt ? limit.until : null;
}

/**
 * What a page whose main read failed shows.
 * @param {number|null} [rateLimitedUntil] ms epoch the Spotify rate limit behind
 *   the failure ends at; null/undefined when a rate limit was not the cause
 * @param {number} [now]
 * @returns {{title: string, message: string, rateLimited: boolean}}
 */
export function describeLoadFailure(rateLimitedUntil, now = Date.now()) {
    if (rateLimitedUntil == null) {
        return {
            title: "Couldn't load this page",
            message: "Spotify didn't send it back. Try again in a moment.",
            rateLimited: false,
        };
    }
    const about = (n, unit) => `about ${n} ${unit}${n === 1 ? '' : 's'}`;
    const minutes = Math.round((rateLimitedUntil - now) / 60_000);
    let wait = 'a moment';
    if (minutes >= 60) wait = about(Math.round(minutes / 60), 'hour');
    else if (minutes >= 1) wait = about(minutes, 'minute');
    return { title: 'Spotify is limiting requests', message: `Try again in ${wait}.`, rateLimited: true };
}
