import { css } from "../lit.js";

/**
 * Every colour in the app, as two palettes of the same variables. Applied to
 * the app root only (<spotify-browser-app theme="dark|light">); custom
 * properties inherit through shadow roots, so components must not re-declare
 * them. tests/colorTokens.test.js keeps colours out of the other files and the
 * two palettes in step.
 *
 * The *-rgb ones are bare channel triples, used as
 * rgba(var(--spf-ink-rgb), 0.1) so one colour serves every opacity.
 */
export const themeStyles = css`
    /* --- THEME: DARK --- */
    :host {
        /* Brand */
        --spf-brand: #1db954;            /* filled buttons, progress, toggles */
        --spf-brand-hover: #1ed760;
        --spf-brand-text: #1db954;       /* brand colour as text or an icon */
        --spf-brand-tint: rgba(30, 215, 96, 0.2);
        --spf-on-brand: #000;            /* text and icons on a brand fill */

        /* Surfaces */
        --spf-bg: #121212;
        --spf-bg-rgb: 18, 18, 18;
        --spf-bg-card: #181818;
        --spf-bg-card-hover: #282828;
        --spf-bg-elevated: #282828;      /* menus, a row lifted while dragged */
        --spf-bg-sunken: #000;           /* desktop sidebar */
        --spf-bg-input: #2a2a2a;
        --spf-bg-pill: #232323;
        --spf-bg-pill-hover: #3a3a3a;
        --spf-popover-rgb: 30, 30, 30;   /* translucent popovers */
        --spf-miniplayer-bg: rgba(40, 40, 40, 0.95);
        --spf-np-bg: #101010;            /* mobile Now Playing, under the tint */
        --spf-skeleton-bg: #282828;
        --spf-art-placeholder: #333;     /* behind artwork that hasn't loaded */
        --spf-btn-bg: rgba(0, 0, 0, 0.3); /* round header buttons */

        /* Text, and the "ink" that overlays, borders and softened text are
           drawn in */
        --spf-text-main: #ffffff;
        --spf-text-sub: #b3b3b3;
        --spf-ink-rgb: 255, 255, 255;
        --spf-hover: rgba(var(--spf-ink-rgb), 0.1);
        --spf-active: rgba(var(--spf-ink-rgb), 0.2);
        --spf-border: rgba(var(--spf-ink-rgb), 0.1);
        --spf-border-subtle: rgba(var(--spf-ink-rgb), 0.05);

        /* A surface in the text colour (pills, the open search box) and what
           is written on it */
        --spf-inverse-bg: #fff;
        --spf-on-inverse: #000;

        /* Over an album-art tint: the hero banners and mobile Now Playing */
        --spf-on-art: #fff;
        --spf-on-art-rgb: 255, 255, 255;
        --spf-on-art-inverse: #000;      /* on a button filled with --spf-on-art */
        --spf-on-art-shadow-rgb: 0, 0, 0; /* text-shadow under hero text */
        --spf-hero-art-filter: blur(20px) brightness(0.6); /* the blurred cover behind a hero */
        --spf-hero-art-opacity: 0.5;
        --spf-hero-fade: linear-gradient(to top, var(--spf-bg) 0%, transparent 25%); /* artist photo into the page */
        --spf-art-tint-opacity: 1;       /* strength of the Now Playing tint */
        --spf-art-shade-rgb: 0, 0, 0;    /* Now Playing: shading towards the bottom */
        --spf-liked-tint-a: #4733b0;     /* Liked Songs page tint */
        --spf-liked-tint-b: #3a2f7a;

        /* On a picture, coloured artwork or a scrim: white in every theme */
        --spf-on-media: #fff;

        /* Scrims (backdrops, overlays on artwork) and shadows */
        --spf-scrim-rgb: 0, 0, 0;
        --spf-shadow-rgb: 0, 0, 0;

        /* Controls */
        --spf-track-bg: #4d4d4d;         /* unfilled part of a slider */
        --spf-switch-off: #535353;
        --spf-thumb: #fff;               /* slider thumbs, switch knobs */

        /* Status */
        --spf-danger: #f15e6c;
        --spf-danger-hover: #ff8b96;
        --spf-delete-rgb: 233, 30, 99;
        --spf-verified: #4cb3ff;
    }

    /* --- THEME: LIGHT --- */
    :host([theme="light"]) {
        /* Brand: the fills keep Spotify green with black on them; green text
           and icons use a darker green that reads on white (5.5:1). */
        --spf-brand: #1db954;
        --spf-brand-hover: #1ed760;
        --spf-brand-text: #117a37;
        --spf-brand-tint: rgba(29, 185, 84, 0.18);
        --spf-on-brand: #000;

        /* Surfaces */
        --spf-bg: #ffffff;
        --spf-bg-rgb: 255, 255, 255;
        --spf-bg-card: #f5f5f5;
        --spf-bg-card-hover: #e9e9e9;
        --spf-bg-elevated: #ffffff;
        --spf-bg-sunken: #f2f2f2;
        --spf-bg-input: #ececec;
        --spf-bg-pill: #ececec;
        --spf-bg-pill-hover: #dedede;
        --spf-popover-rgb: 252, 252, 252;
        --spf-miniplayer-bg: rgba(250, 250, 250, 0.96);
        --spf-np-bg: #fafafa;
        --spf-skeleton-bg: #e4e4e4;
        --spf-art-placeholder: #d9d9d9;
        --spf-btn-bg: rgba(255, 255, 255, 0.6);

        /* Text and ink */
        --spf-text-main: #121212;
        --spf-text-sub: #5e5e5e;
        --spf-ink-rgb: 0, 0, 0;
        --spf-hover: rgba(var(--spf-ink-rgb), 0.06);
        --spf-active: rgba(var(--spf-ink-rgb), 0.12);
        --spf-border: rgba(var(--spf-ink-rgb), 0.12);
        --spf-border-subtle: rgba(var(--spf-ink-rgb), 0.07);

        --spf-inverse-bg: #121212;
        --spf-on-inverse: #fff;

        /* Heroes and Now Playing go light too: dark text on a pale wash of
           the artwork's colour. */
        --spf-on-art: #121212;
        --spf-on-art-rgb: 0, 0, 0;
        --spf-on-art-inverse: #fff;
        --spf-on-art-shadow-rgb: 255, 255, 255;
        --spf-hero-art-filter: blur(20px) brightness(1.15) saturate(1.1);
        --spf-hero-art-opacity: 0.3;
        --spf-hero-fade: linear-gradient(to top, var(--spf-bg) 0%, rgba(var(--spf-bg-rgb), 0.9) 42%, rgba(var(--spf-bg-rgb), 0) 88%);
        --spf-art-tint-opacity: 0.3;
        --spf-art-shade-rgb: 255, 255, 255;
        --spf-liked-tint-a: #b9aef6;
        --spf-liked-tint-b: #d9d3fb;

        --spf-on-media: #fff;

        --spf-scrim-rgb: 0, 0, 0;
        --spf-shadow-rgb: 0, 0, 0;

        --spf-track-bg: #cfcfcf;
        --spf-switch-off: #b0b0b0;
        --spf-thumb: #fff;

        --spf-danger: #c9283a;
        --spf-danger-hover: #a51d2d;
        --spf-delete-rgb: 200, 24, 84;
        --spf-verified: #0d72ea;

        color-scheme: light;
    }
`;
