// ==UserScript==
// @name         YouTube - Old Layout
// @namespace    https://github.com/Ga4iGnida/youtube-old-layout
// @version      1.0.0
// @description  Brings back the classic YouTube watch-page layout: recommendations in the sidebar, description and comments under the player. Disables the experiment flags behind the new design (grid under the player, fixed side panels, split scroll).
// @author       Ga4iGnida
// @license      MIT
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// @updateURL    https://raw.githubusercontent.com/Ga4iGnida/youtube-old-layout/main/youtube-old-layout.user.js
// @downloadURL  https://raw.githubusercontent.com/Ga4iGnida/youtube-old-layout/main/youtube-old-layout.user.js
// ==/UserScript==

// Based on the fix originally published by u/peedrooh on r/youtube:
// https://www.reddit.com/r/youtube/comments/1wzvguw/how_to_get_the_old_youtube_desktop_layout_back/
// Covered by 4PDA: https://4pda.to/2026/10/13/462174/youtube_testiruet_novyj_dizajn_vot_kak_vernut_staryj_esli_on_vam_ne_ponravilsya/
(function () {
    'use strict';

    // Experiment flags that switch YouTube to the new watch-page design.
    // Forcing them to false makes the site fall back to the classic layout.
    const FLAGS = {
        web_watch_eligible_to_switch_to_grid: false,
        web_watch_enable_single_column_grid_view: false,
        web_fixed_panel_watch_next_grid_swap: false,
        web_watch_fixed_default_panels: false,
        web_engagement_panel_show_description: false,
        web_watch_move_summary_to_sd: false,
        web_watch_hero_list: false,
        web_watch_split_scroll: false,
        web_side_rail_dismissible_panels: false,
        kevlar_watch_hide_comments_while_panel_open: false,
        disable_theater_mode: false,
    };

    // Reads of these flags always report false, no matter what value
    // YouTube writes into EXPERIMENT_FLAGS.
    const forceFlags = (ef) => new Proxy(ef, {
        get: (target, key) => (key in FLAGS ? FLAGS[key] : target[key]),
    });

    // Redefines obj[prop] as a get/set pair so new values can be wrapped
    // (or clamped) as soon as YouTube assigns them.
    function trap(obj, prop, onValue) {
        let value = obj[prop];
        if (value) value = onValue(value) ?? value;
        Object.defineProperty(obj, prop, {
            configurable: true,
            get: () => value,
            set: (v) => { value = v ? onValue(v) ?? v : v; },
        });
    }

    // yt -> yt.config_ -> yt.config_.EXPERIMENT_FLAGS
    trap(window, 'yt', (yt) => {
        trap(yt, 'config_', (cfg) => {
            trap(cfg, 'EXPERIMENT_FLAGS', (ef) => forceFlags(ef));
        });
    });

    // Side rail panel (description/comments) of the new layout.
    const style = document.createElement('style');
    style.textContent = '.ytSideRailViewModelHost { display: none !important; }';
    (document.head || document.documentElement).appendChild(style);
})();
