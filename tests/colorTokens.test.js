// Colours live in one place: the theme block of src/styles/shared-styles.js.
// Everything else under src/ refers to them as var(--spf-*), so a second
// palette (light mode) only has to redefine that block. This test fails when
// a hard-coded colour creeps back in.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'src');
const TOKENS = path.join(SRC, 'styles', 'shared-styles.js');

// Colours that are allowed to stay literal, as [file suffix, text on the line].
const ALLOWED = [
    // The dashboard card lives in Home Assistant's theme, not the app's.
    ['index.js', ''],
    ['config_parser.js', "color: '#1DB954'"],          // default launcher icon colour (config)
    ['api.js', 'core #13984'],                          // an issue number
    ['sonos-bridge.js', 'console.log'],                 // debug log styling
    ['bottom-sheet.js', '* '],                          // doc comment
    // Liked Songs artwork and its page tint: a fixed purple in every theme.
    ['pinned-items-manager.js', ''],
    ['spotify-playlist-picker.js', '.art.liked {'],
    ['spotify-library.styles.js', 'linear-gradient(135deg, #4a35d6'],
    ['spotify-playlist-view.js', '#4733b0'],
];

const LITERAL = /#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d|(?:^|[:\s])(?:white|black)\s*(?:[;!"'}`]|$)/;

function* files(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) yield* files(p);
        else if (p.endsWith('.js')) yield p;
    }
}

function themeBlock(text) {
    const start = text.indexOf('--- THEME VARIABLES ---');
    assert.ok(start > 0, 'theme block marker missing from shared-styles.js');
    return text.slice(start, text.indexOf('}', start));
}

test('no hard-coded colours outside the theme block', () => {
    const found = [];
    for (const file of files(SRC)) {
        let text = fs.readFileSync(file, 'utf8');
        if (file === TOKENS) text = text.replace(themeBlock(text), '');
        text.split('\n').forEach((line, i) => {
            if (!LITERAL.test(line)) return;
            if (ALLOWED.some(([f, s]) => file.endsWith(f) && line.includes(s))) return;
            found.push(`${path.relative(SRC, file)}:${i + 1}: ${line.trim().slice(0, 120)}`);
        });
    }
    assert.deepEqual(found, []);
});

test('every --spf colour used is defined in the theme block', () => {
    const defined = new Set(themeBlock(fs.readFileSync(TOKENS, 'utf8')).match(/--spf-[a-z0-9-]+(?=\s*:)/g));
    // Set per component or at runtime, not part of the palette.
    const LOCAL = /^--spf-(text-(xs|sm|base|md|lg|xl|2xl|hero)|safe-|font-|sheet-|app-)/;
    const missing = new Set();
    for (const file of files(SRC)) {
        const text = fs.readFileSync(file, 'utf8');
        const local = new Set(text.match(/--spf-[a-z0-9-]+(?=\s*:)/g) || []);
        for (const m of text.matchAll(/var\(\s*(--spf-[a-z0-9-]+)\s*\)/g)) {
            if (!defined.has(m[1]) && !LOCAL.test(m[1]) && !local.has(m[1])) missing.add(`${m[1]} (${path.relative(SRC, file)})`);
        }
    }
    assert.deepEqual([...missing], []);
});
