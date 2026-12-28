// Home's library sections when their read fails: they say so (and why)
// instead of "No content found.", which reads as an empty library.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalized } from './helpers/lit-env.js';
import { definedElement } from './helpers/elements.js';
import { SpotifyApi } from '../src/api.js';
import '../src/components/spotify-home.js';

document.addEventListener ??= () => {}; // SpotifyApi listens for visibilitychange
const SpotifyHome = definedElement('spotify-home');
const SECTIONS = ['recent', 'favorites', 'artists', 'albums'];

const tooMany = () => { throw { code: 'service_validation_error', message: 'Validation error: Too many requests (retry-after: 23987 seconds)' }; };
const broken = () => { throw { code: 'unknown_error', message: 'boom' }; };
const nothing = () => ({ result: { items: [], total: 0 } });
const onePlaylist = () => ({ result: { items: [{ id: 'p1', name: 'My Mix', type: 'playlist' }], total: 1 } });

/** A home page over a real SpotifyApi; `home.answer` is what every service does. */
function makeHome(t, answer, { mobile = false } = {}) {
    t.mock.method(console, 'warn', () => {});
    window.matchMedia = () => ({ matches: mobile });
    const home = new SpotifyHome();
    home.answer = answer;
    home.hass = { states: {} };
    home.config = {};
    home.api = new SpotifyApi({ states: {}, callWS: async () => ({ response: home.answer() }) }, 'media_player.test');
    return home;
}
const load = (home, options) => Promise.all(SECTIONS.map(key => home.fetchSectionData(key, options)));
const count = (home, re) => (normalized(home.render()).match(re) || []).length;

for (const mobile of [false, true]) {
    const where = mobile ? 'mobile' : 'desktop';

    test(`${where}: every section stopped by a rate limit says so, with the wait`, async (t) => {
        const home = makeHome(t, tooMany, { mobile });
        await load(home);
        assert.equal(count(home, /Spotify is limiting requests\. Try again in about 7 hours\./g), 4);
        assert.equal(count(home, /No content found|No recent items/g), 0);
    });

    test(`${where}: every section that fails for another reason says it could not be loaded`, async (t) => {
        const home = makeHome(t, broken, { mobile });
        await load(home);
        assert.equal(count(home, /Couldn't load this section\./g), 4);
    });

    test(`${where}: sections that really are empty keep their wording`, async (t) => {
        const home = makeHome(t, nothing, { mobile });
        await load(home);
        assert.equal(count(home, /No content found\.|No recent items\./g), 4);
    });
}

test('a failed refresh keeps the items already on screen', async (t) => {
    const home = makeHome(t, onePlaylist);
    await home.fetchSectionData('favorites');
    home.answer = tooMany;
    await home.fetchSectionData('favorites', { replace: true });
    const shown = normalized(home.render());
    assert.match(shown, /My Mix/);
    assert.doesNotMatch(shown, /limiting requests/);
});

test('a refresh that works replaces the failure, with items or with a truly empty list', async (t) => {
    const home = makeHome(t, tooMany);
    await home.fetchSectionData('favorites');
    home.answer = nothing;
    await home.fetchSectionData('favorites', { replace: true });
    assert.equal(count(home, /limiting requests/g), 0);
    assert.equal(count(home, /No content found\./g), 1);
    home.answer = onePlaylist;
    await home.fetchSectionData('favorites', { replace: true });
    assert.match(normalized(home.render()), /My Mix/);
});
