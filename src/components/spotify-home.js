import { LitElement, html } from "../lit.js";
import { sharedStyles } from '../styles/shared-styles.js';
import { homeStyles } from './spotify-home.styles.js';
import { renderCardTemplate, renderCardSkeletonTemplate, renderCarouselSection, itemSubtitle, SUBTITLE_STYLE } from './media-templates.js';
import { loadConfigPins, buildPinnedRow, dedupeRecentAlbums, sectionFetchWindow, homeRefreshDue, sectionFailureText, HOME_RECENT_TRACKS } from './controllers/home-content.js';
import { getItemImage, getPlayingTrackId, fireHaptic, isContextPlaying, getPlayerStateObj, playlistSortParams, rateLimitEnd, IMG_THUMB } from '../utils.js';
import { playingBarsIcon } from './common/icons.js';

// --- Shared snippets (lit templates) ---

function recentPillSkeleton() {
    return html`
      <div class="recent-pill skeleton-pulse">
        <div class="recent-pill-img"></div>
        <div class="recent-pill-text" style="width: 60%; height: 12px; background: var(--spf-art-placeholder); border-radius: 4px;"></div>
      </div>
    `;
}

/** Subtitle shown on home cards: a pinned item's own, else the owner / artists / "Artist". */
const cardSubtitle = (item, type) => itemSubtitle(item, type, SUBTITLE_STYLE.card);

/** Item type of each library section (round skeletons while artists load). */
const SECTION_TYPE = { recent: 'album', favorites: 'playlist', artists: 'artist', albums: 'album' };

class SpotifyHome extends LitElement {
    static get properties() {
        return {
            hass: { type: Object },
            api: { type: Object },
            config: { type: Object },
            _offsets: { type: Object, state: true },
            _totals: { type: Object, state: true },
            _fetching: { type: Object, state: true },
            _sectionData: { type: Object, state: true },
            _expandedSections: { type: Object, state: true },
        };
    }

    static get styles() {
        return [sharedStyles, homeStyles];
    }

    constructor() {
        super();
        this._offsets = { favorites: 0, artists: 0, albums: 0, recent: 0 };
        this._totals = { favorites: null, artists: null, albums: null, recent: null };
        this._fetching = { favorites: false, artists: false, albums: false, recent: false };
        this._sectionData = {}; // Stores { sectionKey: [items] }
        // Sections whose last read failed: { sectionKey: { rateLimitedUntil } }.
        // Plain: fetchSectionData asks for the render itself.
        this._sectionFailures = {};
        this._expandedSections = new Set(); // Section ids toggled from carousel to grid
        this._hasLoaded = false;
        this._lastRefreshAt = 0;
        this._hassSig = undefined;
    }

    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties);
        if (this.hass && this.api && !this._hasLoaded) {
            this.loadHomeData();
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this._clearLongPress();
    }

    /**
     * Gate re-renders on HASS ticks: hass updates arrive ~1/s while playing,
     * but home only shows playing-state info (pill overlays / eq indicators).
     * Skipping unchanged ticks preserves carousel scroll positions and avoids
     * re-rendering the whole home tree every second.
     *
     * The data-load triggers live here (not in updated()) because they must
     * still run on ticks whose render is skipped.
     */
    shouldUpdate(changedProperties) {
        if (changedProperties.has('hass') || changedProperties.has('api') || changedProperties.has('pinned')) {
            if (this.hass && this.api && !this._hasLoaded) {
                this.loadHomeData();
            }

            // Reactive update for Pinned Items (if loaded)
            if (this._hasLoaded && this.hass && this.pinned && changedProperties.has('hass')) {
                const oldHass = changedProperties.get('hass');
                if (this.pinned.hasDataChanged(oldHass, this.hass)) {
                    this.fetchSectionData('pinned');
                }
            }
            if (changedProperties.has('pinned') && this.pinned) {
                // Pinned Manager arrived late, trigger fetch
                this.fetchSectionData('pinned');
            }
        }

        if (changedProperties.has('hass')) {
            const sig = this._hassRenderSignature();
            const hassChanged = sig !== this._hassSig;
            this._hassSig = sig;
            // hass-only tick with nothing home displays changed -> skip render
            if (!hassChanged && changedProperties.size === 1) {
                return false;
            }
        }
        return true;
    }

    /** Everything home reads from hass at render time, as a comparable string. */
    _hassRenderSignature() {
        const entityId = this.api?.entityId || this.config?.entity;
        const stateObj = getPlayerStateObj(this.hass, entityId);
        const attrs = stateObj?.attributes || {};
        return [
            stateObj?.state,
            attrs.media_content_id,
            attrs.media_context_content_id,
            !!this.pinned && this.pinned.checkAvailability(),
            !!this.pinned && this.pinned.canEdit(),
        ].join('|');
    }

    /* --- Long-press on a pinned button opens the reorder editor --- */
    _onPinnedPointerDown(e) {
        // Reset any stale suppression from a prior press before deciding.
        this._suppressClick = false;
        this._clearLongPress();
        // Primary button / touch / pen only.
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const item = e.target.closest('.interactive');
        if (!item || !item.closest('.home-section[data-section-id="pinned"]')) return;
        // Editing requires write access; guests get the buttons read-only.
        if (!this.pinned || !this.pinned.canEdit()) return;

        this._lpStartX = e.clientX;
        this._lpStartY = e.clientY;
        this._longPressTimer = setTimeout(() => {
            this._longPressTimer = null;
            this._suppressClick = true; // cancel the trailing click
            fireHaptic('medium');
            this.dispatchEvent(new CustomEvent('open-reorder', { bubbles: true, composed: true }));
        }, 500);
    }

    _onPinnedPointerMove(e) {
        // Movement means a scroll/drag, not a long-press — cancel.
        if (!this._longPressTimer) return;
        if (Math.abs(e.clientX - this._lpStartX) > 10 || Math.abs(e.clientY - this._lpStartY) > 10) {
            this._clearLongPress();
        }
    }

    _clearLongPress() {
        if (this._longPressTimer) {
            clearTimeout(this._longPressTimer);
            this._longPressTimer = null;
        }
    }

    /* --- Click handlers (per-element, attached in the lit templates) --- */

    _onReorderClick(e) {
        e.stopPropagation();
        this.dispatchEvent(new CustomEvent('open-reorder', { bubbles: true, composed: true }));
    }

    _onNavigateSection(e, sectionId) {
        e.stopPropagation();
        // Dispatch navigation to a route format: 'section:{id}'.
        // This informs the app to load the full table view for this section.
        this.dispatchEvent(new CustomEvent('navigate', {
            detail: { pageId: `section:${sectionId}` },
            bubbles: true, composed: true
        }));
    }

    /** Toggle a section between carousel and grid (survives re-renders). */
    _toggleSectionView(e, sectionId) {
        e.stopPropagation();
        const next = new Set(this._expandedSections);
        if (next.has(sectionId)) {
            next.delete(sectionId);
        } else {
            next.add(sectionId);
        }
        this._expandedSections = next;
    }

    /** Click on a media card or pill (navigate to detail, or play tracks). */
    _onItemClick(item, type, subtitle = '') {
        // A long-press just opened the editor — swallow the click it would
        // otherwise fire (which would navigate/play the pressed item).
        if (this._suppressClick) {
            this._suppressClick = false;
            return;
        }

        const id = item.id;
        const title = item.name || item.title || 'Unknown';

        // SPECIAL CASE: User Library Pinned Item
        if (id === 'user-library') {
            this.dispatchEvent(new CustomEvent('navigate', {
                detail: { pageId: 'likedsongs' },
                bubbles: true, composed: true
            }));
            return;
        }

        // Tracks have no detail page — play them directly (e.g. pinned tracks)
        if (type === 'track') {
            const uri = item.uri || `spotify:track:${id}`;
            this.api.playMedia(uri, 'track');
            return;
        }

        if (id && type) {
            this.dispatchEvent(new CustomEvent('navigate', {
                detail: {
                    pageId: `${type}:${id}`,
                    data: { title, type, subtitle }
                },
                bubbles: true,
                composed: true
            }));
        } else {
            console.warn('[Home] Card click missing id or type:', { id, type });
        }
    }

    /* --- Section templates --- */

    _cardTemplate(item, type) {
        const subtitle = cardSubtitle(item, type);
        return renderCardTemplate(
            { ...item, subtitle },
            type,
            () => this._onItemClick(item, type, subtitle)
        );
    }

    _recentPillTemplate(item, playingId = null, contextPlaying = false) {
        const id = item.id;
        const uri = item.uri;
        const title = item.name || item.title || 'Unknown';
        const img = getItemImage(item, item.type, IMG_THUMB); // 56px pill art (mobile only)

        // Track-level playing (overlay on the art). Note: pinned items might be
        // playlists/albums, but we only match Track ID reliably from HASS.
        let isPlaying = false;
        if (playingId) {
            if (item.type === 'track' && (id === playingId || uri === `spotify:track:${playingId}`)) {
                isPlaying = true;
            }
        }

        return html`
        <div class="recent-pill interactive" @click=${() => this._onItemClick(item, item.type)}>
            <div class="recent-pill-img" style="background-image: url('${img}');">
                 ${isPlaying ? html`<div class="play-btn-overlay mini" style="opacity: 1; background: rgba(var(--spf-scrim-rgb), 0.7);">${playingBarsIcon(18)}</div>` : ''}
            </div>
            <div class="recent-pill-text" style="${isPlaying ? 'color: var(--spf-brand-text); font-weight: bold;' : ''}">${title}</div>
            ${contextPlaying ? html`<div class="pill-eq" aria-label="Now playing">${playingBarsIcon(18)}</div>` : ''}
        </div>
        `;
    }

    /** The line saying why a section has no items, if its read failed; else undefined. */
    _failureLine(sectionId) {
        const failure = this._sectionFailures[sectionId];
        return failure && html`<div class="section-failure">${sectionFailureText(failure.rateLimitedUntil)}</div>`;
    }

    /** A library section (recent / favorites / artists / albums) as a card carousel. */
    _carouselSection(title, sectionId, items) {
        return renderCarouselSection({
            title,
            id: sectionId,
            items,
            type: SECTION_TYPE[sectionId],
            expanded: this._expandedSections.has(sectionId),
            onToggle: (e) => this._toggleSectionView(e, sectionId),
            seeAll: (e) => this._onNavigateSection(e, sectionId),
            subtitle: cardSubtitle,
            onItem: (item, type, subtitle) => this._onItemClick(item, type, subtitle),
            emptyText: this._failureLine(sectionId),
        });
    }

    render() {
        if (!this.config) {
            return html``;
        }
        const isMobile = window.matchMedia('(max-width: 768px)').matches;

        let order = this._getSectionOrder();

        // Always hide pinned if not available/configured
        const hasPinned = !!this.pinned && this.pinned.checkAvailability();
        if (!hasPinned) {
            order = order.filter(k => k !== 'pinned');
        }

        if (isMobile) {
            return this.renderHomeMobile(order);
        }
        return this.renderHomeDesktop(order);
    }

    /**
     * The pinned buttons actually shown: Liked Songs, config pins, the user's
     * pins, then topped up to 8 with recently played items that aren't already
     * pinned. Returns null while pins are still loading.
     */
    _pinnedDisplayItems(stored) {
        return buildPinnedRow(stored, this._sectionData?.recent || []);
    }

    renderPinnedSection(title, sectionId, items = null, playingId, isMobile = false) {
        const canEdit = !!this.pinned && this.pinned.canEdit();

        // Mobile: always render the native-style 2-column pill grid (4 rows tall,
        // sliding horizontally as a carousel once it overflows).
        if (isMobile) {
            return this.renderPinnedMobile(title, sectionId, this._pinnedDisplayItems(items), playingId, canEdit);
        }

        items = this._pinnedDisplayItems(items);

        // 1. Loading — headerless card skeletons (no "Pinned" title).
        if (items === null) {
            return html`
            <section class="home-section" data-section-id="${sectionId}">
                <div class="carousel-wrapper">
                     <div class="carousel-layout" style="gap: 16px; padding-bottom: 8px;">
                        ${Array(6).fill(0).map(() => renderCardSkeletonTemplate())}
                     </div>
                </div>
            </section>
            `;
        }

        // 2. Empty (shouldn't normally happen — Liked Songs is always present).
        if (items.length === 0) return '';

        // 3. Cards. The row is a carousel that scrolls horizontally on overflow.
        // No title, no Edit button — long-pressing any pinned button opens the
        // editor (editors only).
        return html`
        <section class="home-section" data-section-id="${sectionId}">
            <div class="carousel-wrapper">
                 <div class="carousel-layout" style="gap: 16px; padding-bottom: 8px;">
                    ${items.map(item => this._cardTemplate(item, item.type || 'playlist'))}
                 </div>
            </div>
        </section>
        `;
    }

    /**
     * Mobile pinned grid — mirrors the native iOS "quick access" layout: a
     * 2-column grid of pills, 4 rows tall, that slides horizontally as a
     * carousel once it overflows 8 items.
     */
    renderPinnedMobile(title, sectionId, items, playingId, canEdit) {
        // Loading. Row count is capped at 4 (then columns flow sideways), but
        // shrinks to the item count so a couple of pins don't reserve 4 empty rows.
        let content;
        let rows = 4;
        if (items === null) {
            content = Array(8).fill(0).map(() => recentPillSkeleton());
        } else if (items.length === 0) {
            // Read-only guests don't see an empty section; editors get a prompt.
            if (!canEdit) return '';
            content = html`<div style="padding: 8px 0; color: var(--secondary-text-color); font-size: var(--spf-text-base, 13.5px); opacity: 0.7;">Nothing there.</div>`;
        } else {
            content = items.map(item => this._recentPillTemplate(item, playingId, this._isContextPlaying(item.uri)));
            rows = Math.min(4, items.length);
        }

        // No "Pinned" title and no Edit button — long-pressing any pinned button
        // opens the editor (editors only). See _onPinnedPointerDown.
        return html`
        <section class="home-section" data-section-id="${sectionId}">
            <div class="pinned-grid-mobile" id="grid-${sectionId}" data-section="${sectionId}" style="grid-template-rows: repeat(${rows}, 56px);">
                ${content}
            </div>
        </section>
        `;
    }

    renderHomeDesktop(order) {
        const sd = this._sectionData || {};

        const playingId = this._getPlayingTrackId();

        const sections = {
            'pinned': this.renderPinnedSection('Pinned', 'pinned', sd['pinned'], playingId),
            'recent': this._carouselSection('Recently Played', 'recent', sd['recent']),
            'favorites': this._carouselSection('Your Favorite Playlists', 'favorites', sd['favorites']),
            'artists': this._carouselSection('Followed Artists', 'artists', sd['artists']),
            'albums': this._carouselSection('Your Favorite Albums', 'albums', sd['albums']),
        };

        return html`<div class="scroll-content"
            @pointerdown=${this._onPinnedPointerDown}
            @pointermove=${this._onPinnedPointerMove}
            @pointerup=${this._clearLongPress}
            @pointercancel=${this._clearLongPress}
            @pointerleave=${this._clearLongPress}
        >${order.map(key => sections[key] || '')}</div>`;
    }

    _getSectionOrder() {
        // Parser emits home.sort pre-mapped to internal section ids.
        return this.config.home?.sort ||
            ['pinned', 'recent', 'favorites', 'artists', 'albums'];
    }

    _getPlayingTrackId() {
        return getPlayingTrackId(this.hass, this.api?.entityId || this.config?.entity);
    }

    /** True when a pinned item's context (playlist/album/artist/liked) is playing. */
    _isContextPlaying(uri) {
        if (!uri) return false;
        const entityId = this.api?.entityId || this.config?.entity;
        // Liked Songs has no real context URI — match HASS's collection context.
        if (uri === 'spotify:user-library') {
            const stateObj = getPlayerStateObj(this.hass, entityId);
            if (!stateObj || stateObj.state !== 'playing') return false;
            const ctx = stateObj.attributes?.media_context_content_id || '';
            return /collection|liked/i.test(ctx);
        }
        return isContextPlaying(this.hass, entityId, uri);
    }

    renderHomeMobile(order) {
        const sd = this._sectionData || {};
        const playingId = this._getPlayingTrackId();

        // Helper to render special recent grid or standard sections
        const renderSection = (key) => {
            if (key === 'recent') {
                let recentContent;
                if (!sd['recent']) { // Loading
                    recentContent = Array(6).fill(0).map(() => recentPillSkeleton());
                } else if (sd['recent'].length === 0) { // Empty
                    const failure = this._failureLine('recent');
                    recentContent = failure ? html`<div style="padding:20px; opacity:0.5;">${failure}</div>` : 'No recent items.';
                } else { // Data
                    recentContent = sd['recent'].map(item => this._recentPillTemplate(item, playingId, this._isContextPlaying(item.uri)));
                }
                return html`
                    <h3 class="section-title" style="margin-bottom:16px;">Recently Played</h3>
                    <div class="recent-grid-layout" id="grid-recent" data-section="recent" style="margin-bottom: 32px;">
                        ${recentContent}
                    </div>
                `;
            } else if (key === 'pinned') {
                return this.renderPinnedSection('Pinned', 'pinned', sd['pinned'], playingId, true);
            } else if (key === 'favorites') {
                return this._carouselSection('Your Playlists', 'favorites', sd['favorites']);
            } else if (key === 'artists') {
                return this._carouselSection('Your Artists', 'artists', sd['artists']);
            } else if (key === 'albums') {
                return this._carouselSection('Your Albums', 'albums', sd['albums']);
            }
            return '';
        };

        return html`<div class="scroll-content"
            @pointerdown=${this._onPinnedPointerDown}
            @pointermove=${this._onPinnedPointerMove}
            @pointerup=${this._clearLongPress}
            @pointercancel=${this._clearLongPress}
            @pointerleave=${this._clearLongPress}
        >${order.map(key => renderSection(key))}</div>`;
    }



    async loadHomeData() {
        if (!this.hass || !this.api) return;
        this._hasLoaded = true;
        this._lastRefreshAt = Date.now();

        this._offsets = { favorites: 0, artists: 0, albums: 0, recent: 0 };

        // Checks if pinned entity is configured and available
        const hasPinned = this.pinned && this.pinned.checkAvailability();

        let order = this._getSectionOrder();

        // Filter out pinned if not enabled
        if (!hasPinned) {
            order = order.filter(k => k !== 'pinned');
        }

        const fetchList = order.map(key => this.fetchSectionData(key));

        await Promise.allSettled(fetchList);
    }

    /** Resolve `home.pinned.items` into real items once; cached on the manager. */
    async _resolveConfigPins() {
        if (!this.pinned || !this.api || this._configPinsResolved) return;
        if (!this.pinned.hasConfigItems()) { this._configPinsResolved = true; return; }
        try {
            const items = await loadConfigPins(this.api, this.pinned.configItems);
            this.pinned.setResolvedConfigPins(items);
            this._configPinsResolved = true;
        } catch (e) {
            console.warn('[SpotifyHome] Could not resolve config pins:', e);
        }
    }

    /**
     * Re-fetch the library sections in place when the browser is reopened or
     * comes back to the foreground (#26). The page stays cached between opens,
     * so without this a wall tablet shows whatever loaded with the dashboard.
     * Existing items stay on screen until the new ones arrive, and a failed
     * fetch keeps them. Pinned refreshes itself from its sensor, so it's skipped.
     * `since`: see fetchSectionData.
     * @param {{since?: number|null}} [options]
     */
    refreshSections({ since = null } = {}) {
        if (!this._hasLoaded || !this.hass || !this.api) return;
        if (!homeRefreshDue(this._lastRefreshAt)) return;
        this._lastRefreshAt = Date.now();
        for (const key of this._getSectionOrder()) {
            if (key in this._offsets) this.fetchSectionData(key, { replace: true, since });
        }
    }

    /**
     * Load a section's next page, or (`replace`) re-read it from the start.
     * `since` (a Date.now() stamp) lets the recently played section take the
     * recents read the player started at or after it (see
     * SpotifyApi.getRecentTracks); without it that section reads afresh.
     */
    async fetchSectionData(sectionKey, { replace = false, since = null } = {}) {
        if (this._fetching[sectionKey]) return;
        this._fetching[sectionKey] = true;
        this.requestUpdate();

        if (sectionKey === 'pinned') {
            // Config pins need a lookup for their name/artwork (once per page).
            // The manager then returns Liked Songs, config pins, and the user's
            // other pins (already capped). Home tops this up to 8 with recently
            // played items at render time (see _pinnedDisplayItems).
            await this._resolveConfigPins();
            const items = await this.pinned.getItems();
            if (items) {
                this._sectionData = { ...this._sectionData, pinned: items };
            }
            this._fetching['pinned'] = false;
            this.requestUpdate();
            return;
        }

        const { offset, limit } = sectionFetchWindow({
            replace,
            offset: this._offsets[sectionKey],
            loaded: this._sectionData[sectionKey]?.length || 0,
        });
        if (offset > 0 && this._totals[sectionKey] !== null && offset >= this._totals[sectionKey]) {
            this._fetching[sectionKey] = false;
            return;
        }

        const startedAt = Date.now();
        try {
            let data = null;
            let type = 'playlist';

            if (sectionKey === 'favorites') {
                data = await this.api.getSavedPlaylists({ limit: limit, offset: offset, ...playlistSortParams() });
                type = 'playlist';
            }
            else if (sectionKey === 'recent') {
                if (offset > 0) return;
                // The one recents read home shares with the player (30 tracks, see
                // SpotifyApi.getRecentTracks). The row shows the first 20, as when
                // it asked for 20 itself: kept light because it is fetched in
                // parallel with every other home section (see loadHomeData), and
                // 50 full track objects made this the heaviest concurrent call — it
                // would intermittently time out and blank the section. 20 tracks
                // still dedupe to plenty of unique albums.
                const page = await this.api.getRecentTracks({ since });
                if (page) {
                    const uniqueItems = dedupeRecentAlbums(page.items.slice(0, HOME_RECENT_TRACKS));
                    data = { items: uniqueItems, total: uniqueItems.length }; type = 'album';
                }
            }
            else if (sectionKey === 'artists') {
                if (offset > 0) return;
                data = await this.api.getFollowedArtists({ limit });
                type = 'artist';
            }
            else if (sectionKey === 'albums') {
                data = await this.api.getSavedAlbums({ limit, offset });
                type = 'album';
            }

            // data: a page ({ items, total }) or null (failed / nothing read).
            if (data) {
                delete this._sectionFailures[sectionKey];
                if (data.total !== undefined) this._totals[sectionKey] = data.total;
                this._offsets[sectionKey] = (replace ? 0 : offset) + data.items.length;

                // DATA UPDATE: append the new page, or swap the list on a refresh
                const currentItems = replace ? [] : (this._sectionData[sectionKey] || []);
                // We need to store type with the item if not present, or know it generally.
                // mediaCard logic uses item.type OR fallback type.
                // Let's ensure items have type if possible, or we pass it to render.
                const newItems = data.items.map(i => ({ ...i, _fallbackType: type }));

                this._sectionData = {
                    ...this._sectionData,
                    [sectionKey]: [...currentItems, ...newItems]
                };
            } else {
                this._sectionFailures[sectionKey] = { rateLimitedUntil: rateLimitEnd(this.api, startedAt) };
                if (offset === 0 && (!this._sectionData[sectionKey])) {
                    // Empty, so the skeletons end; _failureLine says why.
                    this._sectionData = { ...this._sectionData, [sectionKey]: [] };
                }
            }
        } catch (e) {
            console.error(`Error fetching ${sectionKey}: `, e);
            this._sectionFailures[sectionKey] = { rateLimitedUntil: rateLimitEnd(this.api, startedAt) };
            if (!this._sectionData[sectionKey]) {
                this._sectionData = { ...this._sectionData, [sectionKey]: [] };
            }
        } finally {
            this._fetching[sectionKey] = false;
            this.requestUpdate();
        }
    }
}

customElements.define('spotify-home', SpotifyHome);
