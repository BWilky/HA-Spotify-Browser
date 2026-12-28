// What a page shows when its main read failed: why (a Spotify rate limit, with
// the wait, or a generic failure) and a Try again button.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { normalized, listeners } from './helpers/lit-env.js';
import { definedElement } from './helpers/elements.js';
import { SpotifyApi } from '../src/api.js';
import { describeLoadFailure } from '../src/utils.js';
import '../src/components/spotify-context-view.js';

document.addEventListener ??= () => {}; // SpotifyApi listens for visibilitychange
const SpotifyContextView = definedElement('spotify-context-view');
beforeEach(() => SpotifyContextView.clearAll());

const tooMany = (secs) => ({
    code: 'service_validation_error',
    message: `Validation error: Too many requests (retry-after: ${secs} seconds)`,
});

/** A real SpotifyApi whose services answer from `answer(service)`; a thrown value is the failure. */
const makeApi = (answer) => new SpotifyApi(
    { states: {}, callWS: async (p) => ({ response: answer(p.service) }) }, 'media_player.test');

function makeView(pageId, api) {
    const view = new SpotifyContextView();
    view.pageId = pageId;
    view.hass = {};
    view.api = api;
    view.headers = [];
    view.dispatchEvent = (e) => { view.headers.push({ type: e.type, ...e.detail }); return true; };
    view.getClientRects = () => [{}];
    return view;
}

/** Failed calls are logged on purpose; keep them out of the test output. */
function quiet(t) {
    t.mock.method(console, 'warn', () => {});
    t.mock.method(console, 'error', () => {});
}

// --- wording ---

test('the rate-limit message gives the wait in hours, minutes, then "a moment"', () => {
    const now = 1_000_000;
    const message = (secs) => describeLoadFailure(now + secs * 1000, now).message;
    assert.equal(describeLoadFailure(now + 23987_000, now).title, 'Spotify is limiting requests');
    assert.equal(message(23987), 'Try again in about 7 hours.');
    assert.equal(message(3600), 'Try again in about 1 hour.');
    assert.equal(message(3590), 'Try again in about 1 hour.');
    assert.equal(message(600), 'Try again in about 10 minutes.');
    assert.equal(message(90), 'Try again in about 2 minutes.');
    assert.equal(message(20), 'Try again in a moment.');
    assert.equal(message(-5), 'Try again in a moment.');
});

test('a failure that was not a rate limit gets the generic message', () => {
    for (const until of [null, undefined]) {
        assert.equal(describeLoadFailure(until).title, "Couldn't load this page");
    }
});

// --- api: remembering a 429 ---

test('api: a "Too many requests" failure records when the limit ends', async (t) => {
    quiet(t);
    for (const service of ['get_playlist', 'get_artist']) { // uncached and cached reads
        const api = makeApi(() => { throw tooMany(600); });
        assert.equal(api.rateLimit, null);
        const before = Date.now();
        assert.equal(await api.fetchSpotifyPlus(service, {}), null);
        assert.ok(api.rateLimit.at >= before, service);
        assert.equal(api.rateLimit.until, api.rateLimit.at + 600_000, service);
    }
});

test('api: any other failure records no rate limit', async (t) => {
    quiet(t);
    const api = makeApi(() => { throw { code: 'unknown_error', message: 'Entity not found' }; });
    await api.fetchSpotifyPlus('get_playlist', {});
    assert.equal(api.rateLimit, null);
});

// --- the page ---

test('every page type that fails on a 429 says Spotify is limiting requests', async (t) => {
    quiet(t);
    for (const pageId of ['playlist:p1', 'album:a1', 'artist:r1', 'artist-discography:r1', 'likedsongs', 'section:favorites', 'section:albums', 'section:artists', 'section:recent']) {
        const view = makeView(pageId, makeApi(() => { throw tooMany(23987); }));
        await view.loadPageData();
        const shown = normalized(view.render());
        assert.match(shown, /Spotify is limiting requests/, pageId);
        assert.match(shown, /Try again in about 7 hours\./, pageId);
    }
});

test('a page that fails for another reason does not blame an earlier rate limit', async (t) => {
    quiet(t);
    const api = makeApi(() => { throw { message: 'Not found' }; });
    const at = Date.now() - 5000;
    api.rateLimit = { at, until: at + 3600_000 };
    const view = makeView('playlist:p1', api);
    await view.loadPageData();
    const shown = normalized(view.render());
    assert.match(shown, /Couldn't load this page/);
    assert.doesNotMatch(shown, /limiting requests/);
});

test('Try again reads the page again and shows it once it loads', async (t) => {
    quiet(t);
    let blocked = true;
    const view = makeView('album:a1', makeApi(() => {
        if (blocked) throw tooMany(60);
        return { result: { id: 'a1', name: 'Album', tracks: { items: [{ id: 't1' }], total: 1 } } };
    }));
    await view.loadPageData();
    const [retry] = listeners(view.render());
    blocked = false;
    await retry();
    assert.equal(view._contextData.name, 'Album');
    assert.match(normalized(view.render()), /<spotify-playlist-view/);
});

test('a failed page clears the app header its loading view had titled, only while on screen', async (t) => {
    quiet(t);
    const view = makeView('section:favorites', makeApi(() => { throw tooMany(60); }));
    await view.loadPageData();
    view.updated(new Map([['_contextData', undefined]]));
    assert.deepEqual(view.headers, [{ type: 'header-scroll', alpha: 0, textAlpha: 0, title: '' }]);

    view.headers = [];
    view.getClientRects = () => [];
    view.updated(new Map([['_contextData', undefined]]));
    assert.deepEqual(view.headers, []);
});
